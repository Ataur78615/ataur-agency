import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import User from "@/models/User";
import AppLicense from "@/models/AppLicense";
import AppPurchase from "@/models/AppPurchase";

export async function GET(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const [customers, licenses, purchases] = await Promise.all([
      User.find({ role: "customer" })
        .sort({ createdAt: -1 })
        .select("name email phone isActive lastLoginAt createdAt")
        .lean(),
      AppLicense.find({ status: "active" })
        .select("userId appSlug licenseKey")
        .lean(),
      AppPurchase.find({ status: "paid" })
        .select("userId amount")
        .lean(),
    ]);

    const licenseMap = new Map<string, string[]>();
    for (const l of licenses as any[]) {
      const uid = l.userId.toString();
      const arr = licenseMap.get(uid) || [];
      arr.push(l.appSlug);
      licenseMap.set(uid, arr);
    }

    const spendMap = new Map<string, { count: number; total: number }>();
    for (const p of purchases as any[]) {
      const uid = p.userId.toString();
      const curr = spendMap.get(uid) || { count: 0, total: 0 };
      curr.count += 1;
      curr.total += Number(p.amount || 0);
      spendMap.set(uid, curr);
    }

    return NextResponse.json({
      customers: customers.map((c: any) => {
        const uid = c._id.toString();
        const spend = spendMap.get(uid) || { count: 0, total: 0 };
        return {
          id: uid,
          name: c.name,
          email: c.email,
          phone: c.phone || "",
          isActive: c.isActive !== false,
          lastLoginAt: c.lastLoginAt,
          createdAt: c.createdAt,
          licensedApps: licenseMap.get(uid) || [],
          purchasesCount: spend.count,
          totalSpent: spend.total,
        };
      }),
    });
  } catch (error) {
    console.error("Admin customers error:", error);
    return NextResponse.json(
      { error: "Failed to load customers" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId, isActive } = await req.json();
    if (!userId || typeof isActive !== "boolean") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    await connectToDatabase();
    const updated = await User.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true }
    )
      .select("name email isActive")
      .lean();

    if (!updated) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }

    return NextResponse.json({ customer: updated });
  } catch (error) {
    console.error("Admin PATCH customer error:", error);
    return NextResponse.json(
      { error: "Failed to update customer" },
      { status: 500 }
    );
  }
}
