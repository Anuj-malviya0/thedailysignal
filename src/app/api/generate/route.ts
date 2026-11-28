import { NextResponse } from "next/server";
import { fetchAllRssNews } from "@/lib/newsCollector";
import { generateDailyReport } from "@/lib/reportGenerator";
import { sendDailyBriefingEmail } from "@/lib/mailer";

async function handleGenerate(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sendEmailParam = searchParams.get("sendEmail") === "true";

    // Optional verification for Vercel Cron or webhook caller
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret && authHeader && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Ingest News
    const news = await fetchAllRssNews();

    // 2. Synthesize Report
    const report = await generateDailyReport(news);

    // 3. Dispatch Email if requested or configured
    let emailResult = { success: false, message: "Email not requested" };
    if (sendEmailParam) {
      emailResult = await sendDailyBriefingEmail(report);
    }

    return NextResponse.json({
      success: true,
      reportId: report.id,
      reportDate: report.reportDate,
      newsCollectedCount: news.length,
      emailStatus: emailResult,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function GET(req: Request) {
  return handleGenerate(req);
}

export async function POST(req: Request) {
  return handleGenerate(req);
}
