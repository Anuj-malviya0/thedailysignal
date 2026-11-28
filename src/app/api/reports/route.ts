import { NextResponse } from "next/server";
import { getStoredReports, getReportById } from "@/lib/storage";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (id) {
    const report = getReportById(id);
    if (!report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }
    return NextResponse.json(report);
  }

  const reports = getStoredReports();
  return NextResponse.json(reports);
}
