import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import AppPurchase from "@/models/AppPurchase";
import AppLicense from "@/models/AppLicense";

export async function GET(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const [purchases, licenses] = await Promise.all([
      AppPurchase.find({})
        .sort({ createdAt: -1 })
        .populate("userId", "name email phone")
        .select("-razorpaySignature")
        .lean(),
      AppLicense.find({})
        .sort({ createdAt: -1 })
        .populate("userId", "name email")
        .lean(),
    ]);

    return NextResponse.json({
      purchases: purchases.map((p: any) => ({
        id: p._id.toString(),
        userName: p.userId?.name || "Unknown",
        userEmail: p.userId?.email || "",
        userPhone: p.userId?.phone || "",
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
        refundedAt: p.refundedAt,
        createdAt: p.createdAt,
      })),
      licenses: licenses.map((l: any) => ({
        id: l._id.toString(),
        licenseKey: l.licenseKey,
        userName: l.userId?.name || "Unknown",
        userEmail: l.userId?.email || "",
        appSlug: l.appSlug,
        purchaseId: l.purchaseId?.toString(),
        status: l.status,
        activatedAt: l.activatedAt,
        revokedReason: l.revokedReason || "",
      })),
    });
  } catch (error) {
    console.error("Admin purchases error:", error);
    return NextResponse.json(
      { error: "Failed to load purchases & licenses" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { action, purchaseId, licenseId, reason } = body;

    await connectToDatabase();

    if (action === "refund" && purchaseId) {
      const purchase: any = await AppPurchase.findByIdAndUpdate(
        purchaseId,
        {
          status: "refunded",
          refundedAt: new Date(),
          notes: String(reason || "Marked refunded by admin").slice(0, 200),
        },
        { new: true }
      );
      if (!purchase) {
        return NextResponse.json({ error: "Purchase not found" }, { status: 404 });
      }
      await AppLicense.updateMany(
        { purchaseId: purchase._id },
        {
          status: "refunded",
          revokedReason: String(reason || "Refunded by admin").slice(0, 200),
        }
      );
      return NextResponse.json({ message: "Purchase marked refunded and license revoked" });
    }

    if ((action === "revoke" || action === "activate") && licenseId) {
      const nextStatus = action === "revoke" ? "revoked" : "active";
      const license = await AppLicense.findByIdAndUpdate(
        licenseId,
        {
          status: nextStatus,
          revokedReason:
            action === "revoke"
              ? String(reason || "Revoked by admin").slice(0, 200)
              : "",
        },
        { new: true }
      );
      if (!license) {
        return NextResponse.json({ error: "License not found" }, { status: 404 });
      }
      return NextResponse.json({ license });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Admin PATCH purchases/licenses error:", error);
    return NextResponse.json(
      { error: "Failed to update record" },
      { status: 500 }
    );
  }
}
