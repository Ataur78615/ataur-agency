import { NextResponse } from "next/server";
import {
  getMarketplaceAppBySlug,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";
import { getCurrentSession } from "@/lib/customerAuth";
import connectToDatabase from "@/lib/mongodb";
import AppLicense from "@/models/AppLicense";
import AppReview from "@/models/AppReview";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const app = await getMarketplaceAppBySlug(slug, false);
    if (!app) {
      return NextResponse.json({ error: "App not found" }, { status: 404 });
    }

    await connectToDatabase();
    const reviews = await AppReview.find({
      appSlug: slug,
      isApproved: true,
      isVerifiedPurchase: true,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .select("userName rating title comment isVerifiedPurchase createdAt")
      .lean();

    const session = await getCurrentSession();
    let license: any = null;
    if (session) {
      license = await AppLicense.findOne({
        userId: session.userId,
        appSlug: slug,
        status: "active",
      })
        .select("licenseKey status activatedAt")
        .lean();
    }

    const razorpay = getRazorpayPublicStatus();

    return NextResponse.json({
      app,
      reviews,
      isLicensed: Boolean(license),
      license: license
        ? {
            licenseKey: license.licenseKey,
            status: license.status,
            activatedAt: license.activatedAt,
          }
        : null,
      razorpayMode: razorpay.mode,
      razorpayConfigured: razorpay.configured,
    });
  } catch (error) {
    console.error("GET /api/apps/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to load app details" },
      { status: 500 }
    );
  }
}
