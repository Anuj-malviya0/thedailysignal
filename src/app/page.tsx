import { getTodayReport } from "@/lib/storage";
import { fetchAllRssNews } from "@/lib/newsCollector";
import { generateDailyReport, getTodayDateStr } from "@/lib/reportGenerator";
import { StoryCard } from "@/components/StoryCard";
import { MarketCard } from "@/components/MarketCard";
import GenerateButton from "./GenerateButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const todayStr = getTodayDateStr();
  let report = getTodayReport(todayStr);

  // If today's report has not been generated yet, generate it automatically
  if (!report) {
    const news = await fetchAllRssNews();
    report = await generateDailyReport(news);
  }

  return (
    <div className="space-y-10">
      {/* Notion-style Document Header */}
      <div className="space-y-3 pb-6 border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#736d62] dark:text-[#a8a29e]">
            {report.reportDate} • DAILY DISPATCH
          </span>
          <GenerateButton />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#191919] dark:text-[#f5f5f0]">
          The Daily Signal
        </h1>
      </div>

      {/* Notion-style Callout Block: Executive Summary */}
      <section className="p-4 rounded-md bg-[#cbe896]/20 dark:bg-[#cbe896]/10 border-l-4 border-[#ff7f11] space-y-1">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#853f00] dark:text-[#ff7f11]">
          Executive Summary
        </div>
        <p className="text-sm text-[#191919] dark:text-[#f5f5f0] leading-relaxed">
          {report.summary}
        </p>
      </section>

      {/* 1. Executive Brief */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            1. Executive Brief
          </h2>
          <span className="text-xs text-[#8c8577] dark:text-[#78716c]">Top developments</span>
        </div>
        <div className="space-y-1">
          {report.executiveBrief.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* 2. US Market Pulse */}
      <section className="space-y-4">
        <div className="border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            2. United States Market Pulse
          </h2>
          <p className="text-xs text-[#524d43] dark:text-[#a8a29e] mt-1">
            {report.usMarketPulse.overview}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {report.usMarketPulse.indicators.map((ind) => (
            <MarketCard key={ind.symbol} indicator={ind} />
          ))}
        </div>
      </section>

      {/* 3. Indian Market Brief */}
      <section className="space-y-4">
        <div className="border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            3. Indian Market Brief
          </h2>
          <p className="text-xs text-[#524d43] dark:text-[#a8a29e] mt-1">
            {report.indianMarketBrief.overview}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {report.indianMarketBrief.indicators.map((ind) => (
            <MarketCard key={ind.symbol} indicator={ind} />
          ))}
        </div>
      </section>

      {/* 4. Gold & Silver */}
      <section className="space-y-4">
        <div className="border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            4. Gold & Silver Intelligence
          </h2>
          <p className="text-xs text-[#524d43] dark:text-[#a8a29e] mt-1">
            {report.goldAndSilver.overview}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {report.goldAndSilver.indicators.map((ind) => (
            <MarketCard key={ind.symbol} indicator={ind} />
          ))}
        </div>
      </section>

      {/* 5. AI & Technology */}
      <section className="space-y-4">
        <div className="border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            5. Technology & Artificial Intelligence
          </h2>
          <p className="text-xs text-[#524d43] dark:text-[#a8a29e] mt-1">
            Updates on frontier models, compute infrastructure, and software systems.
          </p>
        </div>
        <div className="space-y-1">
          {report.techAndAI.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* 6. Watchlist News */}
      {/* 6. My Portfolio Holdings Intelligence */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            6. My Tracked Assets & Funds
          </h2>
          <span className="text-xs text-[#736d62] dark:text-[#a8a29e]">Personal Portfolio</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(report.portfolioNews && report.portfolioNews.length > 0
            ? report.portfolioNews
            : report.watchlistNews
          ).map((w) => (
            <div
              key={w.symbol}
              className="p-3 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-[#191919] dark:text-[#f5f5f0]">{w.symbol}</span>
                  <span className="text-[10px] font-mono text-[#8c8577] dark:text-[#78716c]">({w.currency})</span>
                </div>
                <span
                  className={`text-xs font-mono font-medium ${
                    w.isPositive ? "text-[#2d4013] dark:text-[#cbe896]" : "text-[#8f090a] dark:text-[#ff5c5d]"
                  }`}
                >
                  {w.changePercent}
                </span>
              </div>
              <div className="text-xs text-[#736d62] dark:text-[#a8a29e]">
                {w.companyName} • {w.price}
              </div>
              <p className="text-xs text-[#47433b] dark:text-[#d6d3d1] leading-relaxed">
                {w.statusNotes}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Things to Watch Today */}
      <section className="space-y-4">
        <div className="border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 pb-2">
          <h2 className="text-lg font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            7. Upcoming Catalysts
          </h2>
        </div>
        <div className="divide-y divide-[#beb7a4]/20 dark:divide-[#beb7a4]/10">
          {report.thingsToWatchToday.map((item, idx) => (
            <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
              <div>
                <span className="font-medium text-[#191919] dark:text-[#f5f5f0]">{item.event}</span>
                <span className="text-[#736d62] dark:text-[#a8a29e] block sm:inline sm:ml-2">
                  — {item.impact}
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#8c8577] dark:text-[#78716c] shrink-0">
                {item.timeOrDate}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
