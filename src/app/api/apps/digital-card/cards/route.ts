import { NextResponse } from "next/server";
import crypto from "crypto";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import AppLicense from "@/models/AppLicense";
import DigitalCard from "@/models/DigitalCard";

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const license = await AppLicense.findOne({
      userId: session.userId,
      appSlug: "digital-card",
      status: "active",
    }).lean();

    if (!license) {
      return NextResponse.json(
        { error: "Active license required for Ataur Digital Card." },
        { status: 403 }
      );
    }

    const cards = await DigitalCard.find({ userId: session.userId })
      .sort({ updatedAt: -1 })
      .lean();

    return NextResponse.json({ cards });
  } catch (error) {
    console.error("GET digital cards error:", error);
    return NextResponse.json({ error: "Failed to load cards" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const license = await AppLicense.findOne({
      userId: session.userId,
      appSlug: "digital-card",
      status: "active",
    }).lean();

    if (!license) {
      return NextResponse.json(
        { error: "Active license required to publish digital cards." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const businessName = String(body.businessName || "").trim().slice(0, 100);
    const personName = String(body.personName || "").trim().slice(0, 100);

    if (!businessName || !personName) {
      return NextResponse.json(
        { error: "Business name and full name are required." },
        { status: 400 }
      );
    }

    const logoDataUrl = String(body.logoDataUrl || "");
    if (logoDataUrl.length > 350_000) {
      return NextResponse.json(
        { error: "Logo image is too large (max ~250KB)." },
        { status: 400 }
      );
    }

    const requestedSlug = String(body.slug || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);

    const baseSlug =
      requestedSlug ||
      `${businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 24)}-${crypto.randomBytes(3).toString("hex")}`;

    if (body._id) {
      const existing: any = await DigitalCard.findOne({
        _id: body._id,
        userId: session.userId,
      });
      if (!existing) {
        return NextResponse.json({ error: "Card not found" }, { status: 404 });
      }
      existing.businessName = businessName;
      existing.personName = personName;
      existing.role = String(body.role || "").slice(0, 80);
      existing.tagline = String(body.tagline || "").slice(0, 160);
      existing.phone = String(body.phone || "").slice(0, 25);
      existing.whatsapp = String(body.whatsapp || "").slice(0, 25);
      existing.email = String(body.email || "").slice(0, 120);
      existing.website = String(body.website || "").slice(0, 200);
      existing.address = String(body.address || "").slice(0, 240);
      existing.logoDataUrl = logoDataUrl;
      existing.accentColor = String(body.accentColor || "#7c3aed").slice(0, 20);
      existing.socials = {
        instagram: String(body.socials?.instagram || "").slice(0, 200),
        linkedin: String(body.socials?.linkedin || "").slice(0, 200),
        youtube: String(body.socials?.youtube || "").slice(0, 200),
        facebook: String(body.socials?.facebook || "").slice(0, 200),
      };
      existing.isPublished = body.isPublished !== false;
      await existing.save();
      return NextResponse.json({ card: existing });
    }

    const slugConflict = await DigitalCard.findOne({ slug: baseSlug }).lean();
    const finalSlug = slugConflict
      ? `${baseSlug}-${crypto.randomBytes(2).toString("hex")}`
      : baseSlug;

    const card = await DigitalCard.create({
      slug: finalSlug,
      userId: session.userId,
      businessName,
      personName,
      role: String(body.role || "").slice(0, 80),
      tagline: String(body.tagline || "").slice(0, 160),
      phone: String(body.phone || "").slice(0, 25),
      whatsapp: String(body.whatsapp || "").slice(0, 25),
      email: String(body.email || "").slice(0, 120),
      website: String(body.website || "").slice(0, 200),
      address: String(body.address || "").slice(0, 240),
      logoDataUrl,
      accentColor: String(body.accentColor || "#7c3aed").slice(0, 20),
      socials: {
        instagram: String(body.socials?.instagram || "").slice(0, 200),
        linkedin: String(body.socials?.linkedin || "").slice(0, 200),
        youtube: String(body.socials?.youtube || "").slice(0, 200),
        facebook: String(body.socials?.facebook || "").slice(0, 200),
      },
      isPublished: true,
    });

    return NextResponse.json({ card }, { status: 201 });
  } catch (error) {
    console.error("POST digital card error:", error);
    return NextResponse.json(
      { error: "Failed to save digital card" },
      { status: 500 }
    );
  }
}
