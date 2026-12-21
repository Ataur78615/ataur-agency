import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import MarketplaceSettings from "@/models/MarketplaceSettings";

export async function GET(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const settings = await MarketplaceSettings.findOneAndUpdate(
      { key: "global" },
      { $setOnInsert: { key: "global" } },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Admin GET settings error:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const update: Record<string, string> = {};
    if (typeof body.supportEmail === "string") {
      update.supportEmail = body.supportEmail.trim().slice(0, 120);
    }
    if (typeof body.supportWhatsapp === "string") {
      update.supportWhatsapp = body.supportWhatsapp.trim().slice(0, 25);
    }
    if (typeof body.defaultLicenseDisclosure === "string") {
      update.defaultLicenseDisclosure = body.defaultLicenseDisclosure
        .trim()
        .slice(0, 600);
    }
    if (typeof body.bannerNotice === "string") {
      update.bannerNotice = body.bannerNotice.trim().slice(0, 300);
    }

    await connectToDatabase();
    const settings = await MarketplaceSettings.findOneAndUpdate(
      { key: "global" },
      { $set: update },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Admin PATCH settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
