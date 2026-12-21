import { NextResponse } from "next/server";
import crypto from "crypto";
import connectToDatabase from "@/lib/mongodb";
import AppPurchase from "@/models/AppPurchase";
import AppLicense from "@/models/AppLicense";
import { activateLicenseForPurchase } from "@/lib/marketplaceService";

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.warn("RAZORPAY_WEBHOOK_SECRET is not set; rejecting webhook.");
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 503 }
      );
    }

    const signature = req.headers.get("x-razorpay-signature");
    if (!signature) {
      return NextResponse.json(
        { error: "Missing webhook signature" },
        { status: 400 }
      );
    }

    const rawBody = await req.text();
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "utf8");
    const expBuf = Buffer.from(expectedSignature, "utf8");
    if (
      sigBuf.length !== expBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expBuf)
    ) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    const event = JSON.parse(rawBody);
    const eventType: string = event.event || "";
    const paymentEntity = event?.payload?.payment?.entity;
    const orderEntity = event?.payload?.order?.entity;
    const refundEntity = event?.payload?.refund?.entity;

    await connectToDatabase();

    if (eventType === "payment.captured" || eventType === "order.paid") {
      const orderId = paymentEntity?.order_id || orderEntity?.id;
      const paymentId = paymentEntity?.id;
      if (orderId) {
        const purchase: any = await AppPurchase.findOne({
          razorpayOrderId: orderId,
        });
        if (purchase) {
          await activateLicenseForPurchase({
            purchaseId: purchase._id.toString(),
            razorpayPaymentId: paymentId,
            webhookVerified: true,
          });
        }
      }
    } else if (eventType === "payment.failed") {
      const orderId = paymentEntity?.order_id;
      if (orderId) {
        const purchase: any = await AppPurchase.findOne({
          razorpayOrderId: orderId,
        });
        if (purchase && purchase.status === "created") {
          purchase.status = "failed";
          purchase.failureReason =
            paymentEntity?.error_description || "Payment failed";
          purchase.webhookVerified = true;
          await purchase.save();
        }
      }
    } else if (
      eventType === "refund.processed" ||
      eventType === "payment.refunded"
    ) {
      const paymentId = refundEntity?.payment_id || paymentEntity?.id;
      if (paymentId) {
        const purchase: any = await AppPurchase.findOne({
          razorpayPaymentId: paymentId,
        });
        if (purchase) {
          purchase.status = "refunded";
          purchase.refundedAt = new Date();
          purchase.webhookVerified = true;
          await purchase.save();

          await AppLicense.updateMany(
            { purchaseId: purchase._id },
            {
              status: "refunded",
              revokedReason: "Payment refunded via Razorpay",
            }
          );
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
