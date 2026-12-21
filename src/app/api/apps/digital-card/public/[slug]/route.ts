import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import DigitalCard from "@/models/DigitalCard";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    await connectToDatabase();
    const card: any = await DigitalCard.findOne({
      slug,
      isPublished: true,
    })
      .select(
        "slug businessName personName role tagline phone whatsapp email website address logoDataUrl accentColor socials createdAt updatedAt"
      )
      .lean();

    if (!card) {
      return NextResponse.json({ error: "Digital card not found" }, { status: 404 });
    }

    return NextResponse.json({ card });
  } catch (error) {
    console.error("GET public digital card error:", error);
    return NextResponse.json({ error: "Failed to load card" }, { status: 500 });
  }
}
