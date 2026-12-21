import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import MarketplaceApp from "@/models/MarketplaceApp";
import { getPublicMarketplaceApps } from "@/lib/marketplaceService";

export async function GET(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apps = await getPublicMarketplaceApps(true);
    return NextResponse.json({ apps });
  } catch (error) {
    console.error("Admin GET apps error:", error);
    return NextResponse.json({ error: "Failed to load apps" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    if (!(await verifyAdminRequest(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const slug = String(body.slug || "").trim();
    if (!slug) {
      return NextResponse.json({ error: "App slug is required" }, { status: 400 });
    }

    const update: Record<string, any> = {};
    if (body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price < 1 || price > 100000) {
        return NextResponse.json(
          { error: "Price must be between ₹1 and ₹100,000" },
          { status: 400 }
        );
      }
      update.price = Math.round(price);
    }
    if (body.originalPrice !== undefined) {
      const op = Number(body.originalPrice);
      if (Number.isFinite(op) && op >= 1) {
        update.originalPrice = Math.round(op);
      }
    }
    if (typeof body.isEnabled === "boolean") {
      update.isEnabled = body.isEnabled;
    }
    if (typeof body.name === "string" && body.name.trim()) {
      update.name = body.name.trim().slice(0, 100);
    }
    if (typeof body.tagline === "string" && body.tagline.trim()) {
      update.tagline = body.tagline.trim().slice(0, 200);
    }
    if (typeof body.description === "string" && body.description.trim()) {
      update.description = body.description.trim().slice(0, 2000);
    }
    if (typeof body.badge === "string") {
      update.badge = body.badge.trim().slice(0, 40);
    }
    if (typeof body.thirdPartyDisclosure === "string") {
      update.thirdPartyDisclosure = body.thirdPartyDisclosure.trim().slice(0, 600);
    }
    if (Array.isArray(body.screenshots)) {
      update.screenshots = body.screenshots
        .slice(0, 6)
        .map((s: any) => ({
          title: String(s.title || "Preview").slice(0, 80),
          caption: String(s.caption || "").slice(0, 200),
          previewType: String(s.previewType || "custom").slice(0, 40),
          imageUrl: String(s.imageUrl || "").slice(0, 500),
        }));
    }

    await connectToDatabase();
    const updated = await MarketplaceApp.findOneAndUpdate(
      { slug },
      { $set: update },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "App not found" }, { status: 404 });
    }

    return NextResponse.json({ app: updated });
  } catch (error) {
    console.error("Admin PATCH app error:", error);
    return NextResponse.json(
      { error: "Failed to update app" },
      { status: 500 }
    );
  }
}
