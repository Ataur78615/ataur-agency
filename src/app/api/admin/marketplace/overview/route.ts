import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import User from "@/models/User";
import AppPurchase from "@/models/AppPurchase";
import AppLicense from "@/models/AppLicense";
import AppReview from "@/models/AppReview";
import {
  ensureMarketplaceSeeded,
  getPublicMarketplaceApps,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";

export async function GET(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    await ensureMarketplaceSeeded();

    const [
      totalCustomers,
      paidPurchases,
      allPurchasesCount,
      activeLicensesCount,
      verifiedReviewsCount,
      apps,
      perAppStats,
    ] = await Promise.all([
      User.countDocuments({ role: "customer" }),
      AppPurchase.find({ status: "paid" }).select("amount appSlug createdAt").lean(),
      AppPurchase.countDocuments({}),
      AppLicense.countDocuments({ status: "active" }),
      AppReview.countDocuments({ isVerifiedPurchase: true }),
      getPublicMarketplaceApps(true),
      AppPurchase.aggregate([
        { $match: { status: "paid" } },
        {
          $group: {
            _id: "$appSlug",
            revenue: { $sum: "$amount" },
            salesCount: { $sum: 1 },
          },
        },
      ]),
    ]);

    const totalRevenue = paidPurchases.reduce(
      (sum: number, p: any) => sum + Number(p.amount || 0),
      0
    );

    const razorpay = getRazorpayPublicStatus();

    return NextResponse.json({
      kpis: {
        totalCustomers,
        totalPurchases: paidPurchases.length,
        allOrdersCount: allPurchasesCount,
        totalRevenue,
        activeLicenses: activeLicensesCount,
        enabledApps: apps.filter((a) => a.isEnabled).length,
        totalApps: apps.length,
        verifiedReviews: verifiedReviewsCount,
      },
      perAppStats,
      razorpay: {
        configured: razorpay.configured,
        mode: razorpay.mode,
        webhookConfigured: razorpay.webhookConfigured,
      },
    });
  } catch (error) {
    console.error("Admin marketplace overview error:", error);
    return NextResponse.json(
      { error: "Failed to load marketplace overview" },
      { status: 500 }
    );
  }
}
