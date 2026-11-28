import { getReportById } from "@/lib/storage";
import { fetchAllRssNews } from "@/lib/newsCollector";
import { generateDailyReport } from "@/lib/reportGenerator";
import { StoryCard } from "@/components/StoryCard";
import { MarketCard } from "@/components/MarketCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ReportDetailPage({ params }: Props) {
  const resolvedParams = await params;
  let report = getReportById(resolvedParams.id);

  if (!report) {
    // If opening a new serverless container, synthesize and persist
    const news = await fetchAllRssNews();
    report = await generateDailyReport(news);
  }

  if (!report) {
    notFound();
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3 pb-6 border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15">
        <Link
          href="/archive"
          className="inline-flex items-center gap-1.5 text-xs text-[#736d62] dark:text-[#a8a29e] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Archive
        </Link>
        <div className="text-xs font-mono uppercase tracking-wider text-[#736d62] dark:text-[#a8a29e]">
          {report.reportDate} • ARCHIVED REPORT
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#191919] dark:text-[#f5f5f0]">
          {report.title}
        </h1>
      </div>

      {/* Summary */}
      <section className="p-4 rounded-md bg-[#cbe896]/20 dark:bg-[#cbe896]/10 border-l-4 border-[#ff7f11] space-y-1">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#853f00] dark:text-[#ff7f11]">
          Executive Summary
        </div>
        <p className="text-sm text-[#191919] dark:text-[#f5f5f0] leading-relaxed">
          {report.summary}
        </p>
      </section>

      {/* Brief */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          Executive Brief
        </h2>
        <div className="space-y-1">
          {report.executiveBrief.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* US Market */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          US Market Pulse
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {report.usMarketPulse.indicators.map((ind) => (
            <MarketCard key={ind.symbol} indicator={ind} />
          ))}
        </div>
      </section>
    </div>
  );
}
