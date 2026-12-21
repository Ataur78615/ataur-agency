import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/customerAuth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import AppLicense from "@/models/AppLicense";

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ user: null, licenses: [] });
    }

    await connectToDatabase();
    const user: any = await User.findById(session.userId).lean();
    if (!user || !user.isActive) {
      return NextResponse.json({ user: null, licenses: [] });
    }

    const licenses = await AppLicense.find({
      userId: user._id,
      status: "active",
    })
      .select("appSlug licenseKey status activatedAt")
      .lean();

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
      },
      licenses: licenses.map((l: any) => ({
        appSlug: l.appSlug,
        licenseKey: l.licenseKey,
        status: l.status,
        activatedAt: l.activatedAt,
      })),
    });
  } catch (error) {
    console.error("Auth me error:", error);
    return NextResponse.json({ user: null, licenses: [] });
  }
}
