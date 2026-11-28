import { BriefStory } from "@/types/report";
import { ExternalLink } from "lucide-react";

interface StoryCardProps {
  story: BriefStory;
}

export function StoryCard({ story }: StoryCardProps) {
  const getBadgeStyle = (label: string) => {
    switch (label) {
      case "Opportunity":
        return "bg-[#cbe896]/60 text-[#2d4013] dark:bg-[#cbe896]/20 dark:text-[#cbe896]";
      case "Watch":
        return "bg-[#ff7f11]/20 text-[#853f00] dark:bg-[#ff7f11]/20 dark:text-[#ff7f11]";
      case "Risk":
        return "bg-[#ff1b1c]/15 text-[#8f090a] dark:bg-[#ff1b1c]/25 dark:text-[#ff5c5d]";
      default:
        return "bg-[#beb7a4]/30 text-[#47433b] dark:bg-[#beb7a4]/15 dark:text-[#beb7a4]";
    }
  };

  return (
    <article className="py-4 border-b border-[#beb7a4]/20 dark:border-[#beb7a4]/10 last:border-b-0 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded ${getBadgeStyle(
            story.label
          )}`}
        >
          {story.label}
        </span>
        {story.tags && story.tags.length > 0 && (
          <span className="text-[11px] text-[#736d62] dark:text-[#a8a29e]">
            {story.tags.join(" • ")}
          </span>
        )}
      </div>

      <h3 className="text-base font-semibold text-[#191919] dark:text-[#f5f5f0] leading-snug tracking-tight">
        {story.headline}
      </h3>

      <p className="text-sm text-[#47433b] dark:text-[#d6d3d1] leading-relaxed">
        {story.explanation}
      </p>

      {story.whyItMatters && (
        <div className="text-xs text-[#524d43] dark:text-[#a8a29e] pl-3 border-l-2 border-[#beb7a4] dark:border-[#78716c]">
          <span className="font-semibold text-[#191919] dark:text-[#f5f5f0]">Why it matters: </span>
          {story.whyItMatters}
        </div>
      )}

      {story.whatToWatchNext && (
        <div className="text-xs text-[#524d43] dark:text-[#a8a29e] pl-3 border-l-2 border-[#ff7f11]">
          <span className="font-semibold text-[#853f00] dark:text-[#ff7f11]">What to watch: </span>
          {story.whatToWatchNext}
        </div>
      )}

      {story.sources && story.sources.length > 0 && (
        <div className="pt-1 flex items-center justify-between text-[11px] text-[#8c8577] dark:text-[#78716c]">
          <span>Source: {story.sources[0].publisher}</span>
          <a
            href={story.sources[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#ff7f11] hover:underline"
          >
            <span>Original source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </article>
  );
}
