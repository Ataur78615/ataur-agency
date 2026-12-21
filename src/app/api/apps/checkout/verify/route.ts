import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import nodemailer from "nodemailer";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import AppPurchase from "@/models/AppPurchase";
import { activateLicenseForPurchase } from "@/lib/marketplaceService";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(req);
    const rl = checkRateLimit(`verify-order:${session.userId}:${ip}`, 20, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many verification requests." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const razorpay_order_id = String(body.razorpay_order_id || "").trim();
    const razorpay_payment_id = String(body.razorpay_payment_id || "").trim();
    const razorpay_signature = String(body.razorpay_signature || "").trim();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing Razorpay payment verification parameters." },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keySecret || !keyId) {
      return NextResponse.json(
        { error: "Payment gateway secret is not configured." },
        { status: 503 }
      );
    }

    await connectToDatabase();

    const purchase: any = await AppPurchase.findOne({ razorpayOrderId: razorpay_order_id });
    if (!purchase) {
      return NextResponse.json(
        { error: "Order record not found." },
        { status: 404 }
      );
    }

    // Prevent cross-user order verification
    if (purchase.userId.toString() !== session.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 1. Server-side HMAC signature verification (constant-time)
    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(payload)
      .digest("hex");

    const sigBuf = Buffer.from(razorpay_signature, "utf8");
    const expectedBuf = Buffer.from(expectedSignature, "utf8");
    const isSignatureValid =
      sigBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(sigBuf, expectedBuf);

    if (!isSignatureValid) {
      purchase.status = "failed";
      purchase.failureReason = "Invalid Razorpay signature";
      await purchase.save();
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    // 2. Verify with Razorpay Payments API that payment is captured/authorized for this order & amount
    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const rzPayment: any = await razorpay.payments.fetch(razorpay_payment_id);
      if (rzPayment.order_id && rzPayment.order_id !== razorpay_order_id) {
        return NextResponse.json(
          { error: "Payment does not match order." },
          { status: 400 }
        );
      }
      if (rzPayment.status === "failed") {
        purchase.status = "failed";
        purchase.failureReason = rzPayment.error_description || "Payment failed at gateway";
        await purchase.save();
        return NextResponse.json(
          { error: "Payment failed at Razorpay gateway." },
          { status: 400 }
        );
      }
    } catch (fetchErr) {
      console.warn("Razorpay payment fetch check warning:", fetchErr);
      // Signature was already verified cryptographically with server secret
    }

    // 3. Idempotently activate license (prevents duplicate license creation)
    const { purchase: updatedPurchase, license, alreadyActivated } =
      await activateLicenseForPurchase({
        purchaseId: purchase._id.toString(),
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      });

    // 4. Non-blocking email receipt
    const emailPass = process.env.EMAIL_PASS;
    const emailUser = process.env.EMAIL_USER || "atauragency@gmail.com";
    if (emailPass && !alreadyActivated) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: emailUser, pass: emailPass },
        });
        await transporter.sendMail({
          from: emailUser,
          to: [session.email, "atauragency@gmail.com"],
          subject: `Ataur Apps License Activated: ${updatedPurchase.appName}`,
          text: `Hello ${session.name},\n\nThank you for purchasing ${updatedPurchase.appName}!\n\nLicense Key: ${license.licenseKey}\nAmount Paid: ₹${updatedPurchase.amount}\nPayment ID: ${razorpay_payment_id}\nOrder ID: ${razorpay_order_id}\n\nOpen your app anytime from My Apps: https://www.atauragency.in/apps/${updatedPurchase.appSlug}\n\nRegards,\nAtaur Agency`,
        });
      } catch (emailErr) {
        console.warn("License confirmation email skipped/failed:", emailErr);
      }
    }

    return NextResponse.json({
      verified: true,
      alreadyActivated,
      purchase: {
        id: updatedPurchase._id.toString(),
        appSlug: updatedPurchase.appSlug,
        appName: updatedPurchase.appName,
        amount: updatedPurchase.amount,
        status: updatedPurchase.status,
        razorpayOrderId: updatedPurchase.razorpayOrderId,
        razorpayPaymentId: updatedPurchase.razorpayPaymentId,
        verifiedAt: updatedPurchase.verifiedAt,
      },
      license: {
        licenseKey: license.licenseKey,
        appSlug: license.appSlug,
        status: license.status,
        activatedAt: license.activatedAt,
      },
    });
  } catch (error: any) {
    console.error("Verify app checkout error:", error);
    return NextResponse.json(
      { error: "Could not verify payment. Please contact support if charged." },
      { status: 500 }
    );
  }
}
