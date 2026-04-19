import { NextRequest, NextResponse } from "next/server";
import { getRecommendations } from "@/lib/recommendations";
import { Tag } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const needs: Tag[] = body.needs ?? [];

    if (!Array.isArray(needs)) {
      return NextResponse.json(
        { error: "needs must be an array" },
        { status: 400 }
      );
    }

    const results = getRecommendations(needs);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
