import { MarketIndicator } from "@/types/report";

interface MarketCardProps {
  indicator: MarketIndicator;
}

export function MarketCard({ indicator }: MarketCardProps) {
  const isPositive = indicator.isPositive;
  const isNegative = indicator.change.startsWith("-");

  return (
    <div className="py-2.5 px-3 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] hover:bg-[#beb7a4]/10 dark:hover:bg-[#2a2a2a] transition-colors">
      <div className="flex items-center justify-between text-xs text-[#736d62] dark:text-[#a8a29e] mb-1">
        <span className="font-medium text-[#191919] dark:text-[#f5f5f0] truncate">{indicator.name}</span>
        <span className="text-[10px] text-[#8c8577] dark:text-[#78716c] uppercase font-mono">{indicator.market}</span>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-base font-semibold text-[#191919] dark:text-[#f5f5f0] tracking-tight">
            {indicator.value}
          </span>
          {indicator.unit && (
            <span className="text-[10px] text-[#736d62] dark:text-[#a8a29e] font-mono">
              / {indicator.unit}
            </span>
          )}
        </div>
        <span
          className={`text-xs font-medium font-mono ${
            isPositive
              ? "text-[#2d4013] dark:text-[#cbe896] bg-[#cbe896]/50 dark:bg-[#cbe896]/20 px-1.5 py-0.2 rounded"
              : isNegative
              ? "text-[#8f090a] dark:text-[#ff5c5d] bg-[#ff1b1c]/15 dark:bg-[#ff1b1c]/25 px-1.5 py-0.2 rounded"
              : "text-[#524d43] dark:text-[#a8a29e]"
          }`}
        >
          {indicator.change} {indicator.changePercent && `(${indicator.changePercent})`}
        </span>
      </div>
    </div>
  );
}
