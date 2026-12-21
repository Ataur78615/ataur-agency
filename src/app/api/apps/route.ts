import { NextResponse } from "next/server";
import {
  getPublicMarketplaceApps,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";
import { getCurrentSession } from "@/lib/customerAuth";
import connectToDatabase from "@/lib/mongodb";
import AppLicense from "@/models/AppLicense";

export async function GET() {
  try {
    const apps = await getPublicMarketplaceApps(false);
    const session = await getCurrentSession();
    let licensedSlugs: string[] = [];

    if (session) {
      await connectToDatabase();
      const licenses = await AppLicense.find({
        userId: session.userId,
        status: "active",
      })
        .select("appSlug")
        .lean();
      licensedSlugs = licenses.map((l: any) => l.appSlug);
    }

    const razorpay = getRazorpayPublicStatus();
    return NextResponse.json({
      apps,
      licensedSlugs,
      razorpayMode: razorpay.mode,
      razorpayConfigured: razorpay.configured,
    });
  } catch (error) {
    console.error("GET /api/apps error:", error);
    return NextResponse.json(
      { error: "Failed to load marketplace apps" },
      { status: 500 }
    );
  }
}
