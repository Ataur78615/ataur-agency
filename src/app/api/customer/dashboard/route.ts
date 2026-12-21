import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import User from "@/models/User";
import AppLicense from "@/models/AppLicense";
import AppPurchase from "@/models/AppPurchase";
import MarketplaceSettings from "@/models/MarketplaceSettings";
import { getPublicMarketplaceApps } from "@/lib/marketplaceService";

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const [user, licenses, purchases, apps, settings] = await Promise.all([
      User.findById(session.userId)
        .select("name email phone role createdAt lastLoginAt")
        .lean(),
      AppLicense.find({ userId: session.userId })
        .sort({ createdAt: -1 })
        .lean(),
      AppPurchase.find({ userId: session.userId })
        .sort({ createdAt: -1 })
        .select("-razorpaySignature")
        .lean(),
      getPublicMarketplaceApps(true),
      MarketplaceSettings.findOne({ key: "global" }).lean(),
    ]);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const appMap = new Map(apps.map((a) => [a.slug, a]));

    const myApps = licenses.map((lic: any) => {
      const appInfo = appMap.get(lic.appSlug);
      return {
        licenseId: lic._id.toString(),
        licenseKey: lic.licenseKey,
        appSlug: lic.appSlug,
        status: lic.status,
        activatedAt: lic.activatedAt,
        revokedReason: lic.revokedReason || "",
        app: appInfo || null,
      };
    });

    return NextResponse.json({
      user,
      myApps,
      purchases: purchases.map((p: any) => ({
        id: p._id.toString(),
        appSlug: p.appSlug,
        appName: p.appName,
        amount: p.amount,
        currency: p.currency,
        razorpayOrderId: p.razorpayOrderId,
        razorpayPaymentId: p.razorpayPaymentId || "",
        status: p.status,
        failureReason: p.failureReason || "",
        webhookVerified: Boolean(p.webhookVerified),
        verifiedAt: p.verifiedAt,
        createdAt: p.createdAt,
      })),
      support: settings || {
        supportEmail: "atauragency@gmail.com",
        supportWhatsapp: "7250570798",
      },
    });
  } catch (error) {
    console.error("Customer dashboard API error:", error);
    return NextResponse.json(
      { error: "Failed to load customer dashboard" },
      { status: 500 }
    );
  }
}
