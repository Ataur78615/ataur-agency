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
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in or create an account before purchasing." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const rl = checkRateLimit(`create-order:${session.userId}:${ip}`, 12, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many checkout requests. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const appSlug = String(body.appSlug || "").trim();
    if (!appSlug) {
      return NextResponse.json({ error: "App slug is required." }, { status: 400 });
    }

    await connectToDatabase();
    const user: any = await User.findById(session.userId).lean();
    if (!user || !user.isActive) {
      return NextResponse.json({ error: "Account not active." }, { status: 403 });
    }

    const app = await getMarketplaceAppBySlug(appSlug, false);
    if (!app) {
      return NextResponse.json(
        { error: "This app is currently unavailable." },
        { status: 404 }
      );
    }

    // Check if user already holds an active license for this app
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

    const rzStatus = getRazorpayPublicStatus();
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!rzStatus.configured || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Razorpay credentials are not configured on the server. Please configure NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
        },
        { status: 503 }
      );
    }

    const razorpay = new Razorpay({
      key_id: rzStatus.keyId,
      key_secret: keySecret,
    });

    const receipt = `app_${app.slug.slice(0, 12)}_${Date.now().toString(36)}`.slice(0, 40);
    const amountPaise = Math.round(app.price * 100);

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes: {
        appSlug: app.slug,
        appName: app.name,
        userId: session.userId,
        customerEmail: user.email,
      },
    });

    const purchase = await AppPurchase.create({
      userId: session.userId,
      appSlug: app.slug,
      appName: app.name,
      amount: app.price,
      currency: "INR",
      razorpayOrderId: order.id,
      status: "created",
    });

    return NextResponse.json({
      orderId: order.id,
      purchaseId: purchase._id.toString(),
      amount: order.amount,
      currency: order.currency,
      keyId: rzStatus.keyId,
      mode: rzStatus.mode,
      appName: app.name,
      appSlug: app.slug,
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone || "",
      },
    });
  } catch (error: any) {
    console.error("Create app order error:", error);
    return NextResponse.json(
      { error: "Could not initiate payment order. Please try again." },
      { status: 500 }
    );
  }
}
