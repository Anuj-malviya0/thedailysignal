import { getStoredReports } from "@/lib/storage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ArchivePage() {
  const reports = getStoredReports();

  return (
    <div className="space-y-6">
      <div className="border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#191919] dark:text-[#f5f5f0]">
          Briefing Archive
        </h1>
        <p className="text-xs text-[#736d62] dark:text-[#a8a29e] mt-1">
          Historical records of intelligence briefings and executive summaries.
        </p>
      </div>

      {reports.length === 0 ? (
        <div className="text-center py-12 border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 rounded-lg p-8">
          <p className="text-xs text-[#8c8577] dark:text-[#78716c]">No archived reports yet.</p>
        </div>
      ) : (
        <div className="divide-y divide-[#beb7a4]/20 dark:divide-[#beb7a4]/10">
          {reports.map((report) => (
            <Link
              key={report.id}
              href={`/report/${report.id}`}
              className="py-4 block hover:bg-[#beb7a4]/10 dark:hover:bg-[#202020] px-2 rounded transition-colors group"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#8c8577] dark:text-[#78716c] mb-1">
                <span>{report.reportDate}</span>
                <span className="flex items-center gap-1 text-[#ff7f11] font-sans group-hover:underline">
                  View <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
              <h3 className="font-semibold text-base text-[#191919] dark:text-[#f5f5f0] group-hover:text-[#ff7f11] transition-colors">
                {report.title}
              </h3>
              <p className="text-xs text-[#524d43] dark:text-[#a8a29e] line-clamp-2 mt-1 leading-relaxed">
                {report.summary}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
