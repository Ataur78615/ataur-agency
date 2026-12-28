import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import {
  getMarketplaceAppBySlug,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";
import AppLicense from "@/models/AppLicense";
import AppPurchase from "@/models/AppPurchase";
import User from "@/models/User";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const rawSlug = String(
      body.slug || body.appSlug || body.appId || ""
    ).trim();

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keyId || !keySecret) {
      console.error("[Razorpay Order] Missing Razorpay credentials in environment.");
      return NextResponse.json(
        {
          error:
            "Razorpay credentials are not configured on the server. Set NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
        },
        { status: 500 }
      );
    }

    const ip = getClientIp(req);
    const rl = checkRateLimit(`razorpay-order:${ip}`, 20, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many checkout requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // Mode 1: Marketplace App Checkout (authoritative price lookup, never trusts client amount)
    if (rawSlug) {
      const app = await getMarketplaceAppBySlug(rawSlug, false);
      if (!app) {
        return NextResponse.json(
          { error: "Requested marketplace app was not found or is currently disabled." },
          { status: 404 }
        );
      }

      const session = await getCurrentSession().catch(() => null);
      let customerPrefill = { name: "", email: "", contact: "" };

      if (session) {
        try {
          await connectToDatabase();
          const user = await User.findById(session.userId)
            .select("name email phone")
            .lean<{ name?: string; email?: string; phone?: string } | null>();
          if (user) {
            customerPrefill = {
              name: user.name || "",
              email: user.email || "",
              contact: user.phone || "",
            };
          }

          const existingLicense = await AppLicense.findOne({
            userId: session.userId,
            appSlug: app.slug,
            status: "active",
          }).lean();

          if (existingLicense) {
            return NextResponse.json(
              { error: "You already own an active license for this app." },
              { status: 409 }
            );
          }
        } catch (dbCheckErr) {
          console.warn(
            "[Razorpay Order] Proceeding without DB license pre-check:",
            dbCheckErr instanceof Error ? dbCheckErr.message : dbCheckErr
          );
        }
      }

      const amountPaise = Math.round(app.price * 100);
      const receipt = `app_${app.slug.slice(0, 12)}_${Date.now().toString(36)}`.slice(0, 40);

      const order = await razorpay.orders.create({
        amount: amountPaise,
        currency: "INR",
        receipt,
        notes: {
          appSlug: app.slug,
          appTitle: app.name,
          userId: session?.userId || "guest",
          customerEmail: customerPrefill.email || "",
        },
      });

      let purchaseId: string | undefined;
      if (session) {
        try {
          await connectToDatabase();
          const purchase = await AppPurchase.create({
            userId: session.userId,
            appSlug: app.slug,
            appName: app.name,
            amount: app.price,
            currency: "INR",
            razorpayOrderId: order.id,
            status: "created",
          });
          purchaseId = purchase._id.toString();
        } catch (purchaseErr) {
          console.warn(
            "[Razorpay Order] Pending AppPurchase insert skipped:",
            purchaseErr instanceof Error ? purchaseErr.message : purchaseErr
          );
        }
      }

      const rzStatus = getRazorpayPublicStatus();
      return NextResponse.json({
        id: order.id,
        orderId: order.id,
        purchaseId,
        amount: order.amount,
        currency: order.currency,
        keyId,
        appTitle: app.name,
        appSlug: app.slug,
        mode: rzStatus.mode,
        prefill: customerPrefill,
      });
    }

    // Mode 2: Legacy agency service / audit order flow (requires positive numeric amount)
    const numericAmount = Number(body.amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        { error: "Either an app slug/appId or a valid amount is required." },
        { status: 400 }
      );
    }

    const currency = typeof body.currency === "string" && body.currency.trim()
      ? body.currency.trim().toUpperCase()
      : "INR";
    const receipt = typeof body.receipt === "string" && body.receipt.trim()
      ? body.receipt.trim().slice(0, 40)
      : `rcpt_${Date.now().toString(36)}`;

    const order = await razorpay.orders.create({
      amount: Math.round(numericAmount * 100),
      currency,
      receipt,
    });

    return NextResponse.json({
      ...order,
      orderId: order.id,
      keyId,
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "Failed to create Razorpay order";
    console.error("[Razorpay Order] Error creating order:", error);
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}
