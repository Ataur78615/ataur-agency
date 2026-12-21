import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { getCurrentSession } from "@/lib/customerAuth";
import AppLicense from "@/models/AppLicense";
import UserAppData from "@/models/UserAppData";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await context.params;
    await connectToDatabase();

    const license = await AppLicense.findOne({
      userId: session.userId,
      appSlug: slug,
      status: "active",
    }).lean();

    if (!license) {
      return NextResponse.json(
        { error: "Active license required to access cloud app data." },
        { status: 403 }
      );
    }

    const record: any = await UserAppData.findOne({
      userId: session.userId,
      appSlug: slug,
    }).lean();

    return NextResponse.json({ data: record?.data || null });
  } catch (error) {
    console.error("GET user app data error:", error);
    return NextResponse.json(
      { error: "Failed to load saved data" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await context.params;
    const raw = await req.text();
    if (raw.length > 512 * 1024) {
      return NextResponse.json(
        { error: "Payload exceeds 512KB storage limit." },
        { status: 413 }
      );
    }

    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    await connectToDatabase();
    const license = await AppLicense.findOne({
      userId: session.userId,
      appSlug: slug,
      status: "active",
    }).lean();

    if (!license) {
      return NextResponse.json(
        { error: "Active license required to save cloud app data." },
        { status: 403 }
      );
    }

    await UserAppData.findOneAndUpdate(
      { userId: session.userId, appSlug: slug },
      { data: parsed.data ?? parsed },
      { upsert: true, new: true }
    );

    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("PUT user app data error:", error);
    return NextResponse.json(
      { error: "Failed to save data" },
      { status: 500 }
    );
  }
}
