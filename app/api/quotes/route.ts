import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Quote from "@/lib/models/Quote";
import { z } from "zod";

const quoteSchema = z.object({
  clientId: z.string().min(1),
  breakdown: z.any(),
  total: z.number(),
  profit: z.number(),
});

export async function POST(req: NextRequest) {
  await dbConnect();
  try {
    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.errors },
        { status: 400 }
      );
    }
    // No ObjectId validation or conversion
    const quote = await Quote.create({
      ...parsed.data,
    });
    return NextResponse.json(quote, { status: 201 });
  } catch (err) {
    // Log the error for debugging
    console.error("Error saving quote:", err);
    return NextResponse.json(
      { error: "Server error", details: String(err) },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  await dbConnect();
  try {
    const { searchParams } = new URL(req.url);
    const clientId = searchParams.get("clientId");
    if (clientId) {
      const quotes = await Quote.find({ clientId });
      return NextResponse.json(quotes);
    } else {
      const quotes = await Quote.find({});
      return NextResponse.json(quotes);
    }
  } catch (err) {
    return NextResponse.json(
      { error: "Server error", details: String(err) },
      { status: 500 }
    );
  }
}
