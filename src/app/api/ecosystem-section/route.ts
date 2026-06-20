import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { EcosystemSection } from "@/lib/models/EcosystemSection";
import { PARTNERS_HEADER, ECOSYSTEM_CARDS } from "@/content/partners";

export async function GET() {
  try {
    await connectDB();
    let section = await EcosystemSection.findOne().lean();

    if (!section) {
      // Auto-seed from static content on first request
      section = await EcosystemSection.create({
        eyebrow: PARTNERS_HEADER.eyebrow,
        heading: PARTNERS_HEADER.heading,
        subheading: PARTNERS_HEADER.subheading,
        cards: ECOSYSTEM_CARDS.map((c, i) => ({ ...c, order: i })),
      });
    }

    return NextResponse.json(section);
  } catch (err) {
    console.error("[ecosystem-section] GET error:", err);
    return NextResponse.json(
      { error: "Failed to fetch ecosystem section" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const section = await EcosystemSection.findOneAndUpdate({}, body, {
      upsert: true,
      new: true,
    }).lean();
    return NextResponse.json(section);
  } catch (err) {
    console.error("[ecosystem-section] PUT error:", err);
    return NextResponse.json(
      { error: "Failed to update ecosystem section" },
      { status: 500 }
    );
  }
}
