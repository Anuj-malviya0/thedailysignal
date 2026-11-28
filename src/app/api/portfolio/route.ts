import { NextResponse } from "next/server";
import { getPortfolioHoldings, savePortfolioHoldings } from "@/lib/storage";

export async function GET() {
  const holdings = getPortfolioHoldings();
  return NextResponse.json(holdings);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (Array.isArray(body)) {
      savePortfolioHoldings(body);
      return NextResponse.json({ success: true, count: body.length });
    }
    return NextResponse.json({ error: "Invalid payload, array expected" }, { status: 400 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
