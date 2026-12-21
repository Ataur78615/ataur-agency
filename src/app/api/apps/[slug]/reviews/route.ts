import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import AppPurchase from "@/models/AppPurchase";
import AppLicense from "@/models/AppLicense";
import AppReview from "@/models/AppReview";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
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

    return NextResponse.json({ reviews });
  } catch (error) {
    console.error("GET reviews error:", error);
    return NextResponse.json(
      { error: "Failed to load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in to submit a verified customer review." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const rl = checkRateLimit(`review:${session.userId}:${ip}`, 5, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many review submissions. Please wait a minute." },
        { status: 429 }
      );
    }

    const { slug } = await context.params;
    const body = await req.json();
    const rating = Number(body.rating);
    const title = String(body.title || "").trim();
    const comment = String(body.comment || "").trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be an integer between 1 and 5." },
        { status: 400 }
      );
    }
    if (title.length < 3 || title.length > 120) {
      return NextResponse.json(
        { error: "Review headline must be 3-120 characters." },
        { status: 400 }
      );
    }
    if (comment.length < 10 || comment.length > 1000) {
      return NextResponse.json(
        { error: "Review comment must be 10-1000 characters." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Only genuine verified purchasers with an active license may submit a review
    const [paidPurchase, activeLicense]: any = await Promise.all([
      AppPurchase.findOne({
        userId: session.userId,
        appSlug: slug,
        status: "paid",
      }).lean(),
      AppLicense.findOne({
        userId: session.userId,
        appSlug: slug,
        status: "active",
      }).lean(),
    ]);

    if (!paidPurchase || !activeLicense) {
      return NextResponse.json(
        {
          error:
            "Only customers with a verified purchase & active license for this app can post a review.",
        },
        { status: 403 }
      );
    }

    const review = await AppReview.findOneAndUpdate(
      { userId: session.userId, appSlug: slug },
      {
        appSlug: slug,
        userId: session.userId,
        userName: session.name,
        purchaseId: paidPurchase._id,
        rating,
        title,
        comment,
        isVerifiedPurchase: true,
        isApproved: true,
      },
      { upsert: true, new: true }
    );

    return NextResponse.json(
      {
        review: {
          _id: review._id.toString(),
          userName: review.userName,
          rating: review.rating,
          title: review.title,
          comment: review.comment,
          isVerifiedPurchase: review.isVerifiedPurchase,
          createdAt: review.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST review error:", error);
    return NextResponse.json(
      { error: "Failed to save review" },
      { status: 500 }
    );
  }
}
