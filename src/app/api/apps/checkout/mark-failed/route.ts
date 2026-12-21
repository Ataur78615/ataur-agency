import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import AppPurchase from "@/models/AppPurchase";

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const orderId = String(body.razorpay_order_id || "").trim();
    const reason = String(body.reason || "Payment failed or cancelled").slice(0, 300);

    if (!orderId) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 });
    }

    await connectToDatabase();
    const purchase: any = await AppPurchase.findOne({ razorpayOrderId: orderId });
    if (!purchase || purchase.userId.toString() !== session.userId) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Never downgrade an already paid purchase
    if (purchase.status === "created") {
      purchase.status = "failed";
      purchase.failureReason = reason;
      await purchase.save();
    }

    return NextResponse.json({ status: purchase.status });
  } catch (error) {
    console.error("Mark failed error:", error);
    return NextResponse.json({ error: "Failed to record status" }, { status: 500 });
  }
}
