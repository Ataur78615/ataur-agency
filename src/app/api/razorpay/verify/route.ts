import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import nodemailer from "nodemailer";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import PaymentData from "@/models/PaymentData";
import AppPurchase from "@/models/AppPurchase";
import { activateLicenseForPurchase } from "@/lib/marketplaceService";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid verification payload." },
        { status: 400 }
      );
    }

    const ip = getClientIp(req);
    const rl = checkRateLimit(`razorpay-verify:${ip}`, 25, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many payment verification attempts." },
        { status: 429 }
      );
    }

    const razorpay_order_id = String(body.razorpay_order_id || "").trim();
    const razorpay_payment_id = String(body.razorpay_payment_id || "").trim();
    const razorpay_signature = String(body.razorpay_signature || "").trim();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing Razorpay order ID, payment ID, or signature." },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keyId || !keySecret) {
      console.error("[Razorpay Verify] Server credentials missing.");
      return NextResponse.json(
        { error: "Payment gateway secret is not configured." },
        { status: 500 }
      );
    }

    // 1. Cryptographic HMAC-SHA256 verification using timingSafeEqual
    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(payload)
      .digest("hex");

    const sigBuf = Buffer.from(razorpay_signature, "utf8");
    const expectedBuf = Buffer.from(expectedSignature, "utf8");
    const isAuthentic =
      sigBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(sigBuf, expectedBuf);

    if (!isAuthentic) {
      return NextResponse.json(
        { verified: false, error: "Invalid payment signature." },
        { status: 400 }
      );
    }

    // 2. Confirm order/payment status from Razorpay API when network reachable
    let fetchedAppSlug = String(body.appSlug || body.slug || "").trim();
    let fetchedAppTitle = String(body.appTitle || body.packageName || "").trim();
    let fetchedAmount = typeof body.amount === "number" ? body.amount : 0;

    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const rzPayment = (await razorpay.payments.fetch(razorpay_payment_id)) as {
        order_id?: string;
        status?: string;
        error_description?: string;
        amount?: number;
        notes?: Record<string, string>;
      };
      if (rzPayment?.order_id && rzPayment.order_id !== razorpay_order_id) {
        return NextResponse.json(
          { verified: false, error: "Payment ID does not match order ID." },
          { status: 400 }
        );
      }
      if (rzPayment?.status === "failed") {
        return NextResponse.json(
          {
            verified: false,
            error: rzPayment.error_description || "Payment failed at gateway.",
          },
          { status: 400 }
        );
      }
      if (rzPayment?.amount) {
        fetchedAmount = Number(rzPayment.amount) / 100;
      }
      if (rzPayment?.notes?.appSlug) fetchedAppSlug = String(rzPayment.notes.appSlug);
      if (rzPayment?.notes?.appTitle) fetchedAppTitle = String(rzPayment.notes.appTitle);
    } catch (fetchErr) {
      console.warn(
        "[Razorpay Verify] Gateway fetch skipped (HMAC already verified):",
        fetchErr instanceof Error ? fetchErr.message : fetchErr
      );
    }

    const session = await getCurrentSession().catch(() => null);
    const userData = (body.userData && typeof body.userData === "object" ? body.userData : {}) as {
      name?: string;
      email?: string;
      phone?: string;
    };

    const customerName =
      String(userData.name || session?.name || "Ataur Apps Customer").trim();
    const customerEmail =
      String(userData.email || session?.email || "customer@atauragency.in").trim();
    const customerPhone =
      String(userData.phone || "Not Provided").trim();
    const serviceLabel =
      fetchedAppTitle || fetchedAppSlug || "Ataur Agency Software";

    // 3. Idempotently persist purchase & license entitlement in MongoDB
    let dbSaved = false;
    let purchaseId: string = razorpay_payment_id;
    let licenseKey: string | undefined;

    try {
      await connectToDatabase();

      // A) Authenticated marketplace AppPurchase -> activate AppLicense
      const existingAppPurchase = await AppPurchase.findOne({
        razorpayOrderId: razorpay_order_id,
      }).select("_id userId");

      if (existingAppPurchase) {
        if (session && existingAppPurchase.userId.toString() !== session.userId) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        const { purchase: updatedPurchase, license } =
          await activateLicenseForPurchase({
            purchaseId: existingAppPurchase._id.toString(),
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
          });
        purchaseId = updatedPurchase._id.toString();
        licenseKey = license.licenseKey;
        fetchedAppSlug = updatedPurchase.appSlug;
        fetchedAppTitle = updatedPurchase.appName;
        fetchedAmount = updatedPurchase.amount;
        dbSaved = true;
      } else if (session && fetchedAppSlug) {
        // User signed in after order creation or paid via unified route: upsert idempotent AppPurchase
        let purchaseDoc = await AppPurchase.findOne({
          $or: [
            { razorpayPaymentId: razorpay_payment_id },
            { razorpayOrderId: razorpay_order_id },
          ],
        });
        if (!purchaseDoc) {
          purchaseDoc = await AppPurchase.create({
            userId: session.userId,
            appSlug: fetchedAppSlug,
            appName: serviceLabel,
            amount: fetchedAmount || 0,
            currency: "INR",
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            status: "created",
          });
        }
        const { purchase: updatedPurchase, license } =
          await activateLicenseForPurchase({
            purchaseId: purchaseDoc._id.toString(),
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
          });
        purchaseId = updatedPurchase._id.toString();
        licenseKey = license.licenseKey;
        dbSaved = true;
      }

      // B) Idempotent PaymentData log for guest purchases, audits, and revenue accounting
      const paymentDoc = await PaymentData.findOneAndUpdate(
        {
          $or: [
            { paymentId: razorpay_payment_id },
            { orderId: razorpay_order_id },
          ],
        },
        {
          $setOnInsert: {
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            whatsappNumber: customerPhone,
            serviceType: serviceLabel,
            amount: fetchedAmount || 0,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
            status: "paid",
          },
        },
        { upsert: true, new: true }
      ).lean<{ _id?: { toString: () => string } } | null>();

      if (purchaseId === razorpay_payment_id && paymentDoc?._id) {
        purchaseId = paymentDoc._id.toString();
      }
      dbSaved = true;
    } catch (dbErr) {
      console.error("[Razorpay Verify] MongoDB persistence failed:", dbErr);
    }

    // 4. Optional non-blocking email notification
    const emailUser = process.env.EMAIL_USER || "atauragency@gmail.com";
    const emailPass = process.env.EMAIL_PASS;
    if (emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: emailUser, pass: emailPass },
        });
        await transporter.sendMail({
          from: emailUser,
          to: "atauragency@gmail.com",
          subject: `Verified Payment: ${serviceLabel}`,
          text: `Verified Payment Received\nName: ${customerName}\nEmail: ${customerEmail}\nService/App: ${serviceLabel}\nAmount: ₹${fetchedAmount}\nPayment ID: ${razorpay_payment_id}\nOrder ID: ${razorpay_order_id}\nPurchase ID: ${purchaseId}\nLicense Key: ${licenseKey || "N/A"}\nDB Saved: ${dbSaved ? "Yes" : "No"}`,
        });
      } catch (emailErr) {
        console.warn("[Razorpay Verify] Email notification skipped:", emailErr);
      }
    }

    const whatsappUrl = `https://wa.me/917250570798?text=${encodeURIComponent(
      `Verified Payment Received!\n\nApp / Service: ${serviceLabel}\nAmount: ₹${fetchedAmount}\nPayment ID: ${razorpay_payment_id}\nOrder ID: ${razorpay_order_id}`
    )}`;

    return NextResponse.json({
      verified: true,
      purchaseId,
      licenseKey,
      appSlug: fetchedAppSlug,
      appTitle: fetchedAppTitle || serviceLabel,
      amount: fetchedAmount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      dbSaved,
      message: "Payment verified successfully.",
      whatsappUrl,
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "Failed to verify payment";
    console.error("[Razorpay Verify] Verification error:", error);
    return NextResponse.json({ verified: false, error: errMsg }, { status: 500 });
  }
}
