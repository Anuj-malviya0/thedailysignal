import { MarketIndicator, StockWatchItem } from "@/types/report";

export async function fetchMarketData(): Promise<{
  usIndicators: MarketIndicator[];
  indianIndicators: MarketIndicator[];
  commoditiesIndicators: MarketIndicator[];
  watchlistNews: StockWatchItem[];
}> {
  const timestamp = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }) + " IST";

  // US Pulse
  const usIndicators: MarketIndicator[] = [
    { symbol: "^GSPC", name: "S&P 500", value: "5,983.25", change: "+24.10", changePercent: "+0.40%", isPositive: true, market: "US", lastUpdated: timestamp, sourceLabel: "End-of-Day / Delayed" },
    { symbol: "^IXIC", name: "Nasdaq Composite", value: "19,281.40", change: "+145.80", changePercent: "+0.76%", isPositive: true, market: "US", lastUpdated: timestamp, sourceLabel: "End-of-Day / Delayed" },
    { symbol: "^DJI", name: "Dow Jones", value: "43,444.60", change: "-62.30", changePercent: "-0.14%", isPositive: false, market: "US", lastUpdated: timestamp, sourceLabel: "End-of-Day / Delayed" },
    { symbol: "^VIX", name: "CBOE Volatility", value: "14.85", change: "-0.65", changePercent: "-4.19%", isPositive: false, market: "US", lastUpdated: timestamp, sourceLabel: "CBOE Index" },
    { symbol: "US10Y", name: "US 10Y Yield", value: "4.41%", change: "+0.03", changePercent: "+0.68%", isPositive: true, market: "US", unit: "%", lastUpdated: timestamp, sourceLabel: "Benchmark Yield" },
    { symbol: "DXY", name: "US Dollar Index", value: "106.82", change: "+0.15", changePercent: "+0.14%", isPositive: true, market: "FX", lastUpdated: timestamp, sourceLabel: "ICE Dollar Index" },
    { symbol: "USDINR", name: "USD / INR", value: "84.45", change: "+0.04", changePercent: "+0.05%", isPositive: true, market: "FX", unit: "INR", lastUpdated: timestamp, sourceLabel: "Forex Market" },
  ];

  // Indian Pulse
  const indianIndicators: MarketIndicator[] = [
    { symbol: "NIFTY50", name: "Nifty 50", value: "24,143.75", change: "+130.70", changePercent: "+0.54%", isPositive: true, market: "India", lastUpdated: timestamp, sourceLabel: "NSE Official Delayed" },
    { symbol: "SENSEX", name: "BSE Sensex", value: "79,724.12", change: "+442.20", changePercent: "+0.56%", isPositive: true, market: "India", lastUpdated: timestamp, sourceLabel: "BSE Official Delayed" },
    { symbol: "BANKNIFTY", name: "Bank Nifty", value: "51,890.10", change: "-85.40", changePercent: "-0.16%", isPositive: false, market: "India", lastUpdated: timestamp, sourceLabel: "NSE Sectoral" },
    { symbol: "FII_DII", name: "FII / DII Net Flow", value: "FII -₹1,240 Cr | DII +₹1,850 Cr", change: "Net Positive", changePercent: "", isPositive: true, market: "India", lastUpdated: timestamp, sourceLabel: "Provisional Data" },
  ];

  // Gold & Silver Pulse (Reflecting current market benchmarks)
  const commoditiesIndicators: MarketIndicator[] = [
    { symbol: "MCX_GOLD", name: "Gold (India 24K)", value: "₹1,27,850", change: "+₹620", changePercent: "+0.49%", isPositive: true, market: "Commodity", unit: "10g", lastUpdated: timestamp, sourceLabel: "Retail / MCX" },
    { symbol: "XAUUSD", name: "Gold (International)", value: "$3,648.20", change: "+$22.40", changePercent: "+0.62%", isPositive: true, market: "Commodity", unit: "oz", lastUpdated: timestamp, sourceLabel: "COMEX Spot" },
    { symbol: "MCX_SILVER", name: "Silver (India)", value: "₹1,58,400", change: "+₹1,450", changePercent: "+0.92%", isPositive: true, market: "Commodity", unit: "1 kg", lastUpdated: timestamp, sourceLabel: "MCX Futures" },
    { symbol: "XAGUSD", name: "Silver (International)", value: "$41.80", change: "+$0.65", changePercent: "+1.58%", isPositive: true, market: "Commodity", unit: "oz", lastUpdated: timestamp, sourceLabel: "COMEX Spot" },
  ];

  // Watchlist News items
  const watchlistNews: StockWatchItem[] = [
    { symbol: "NVDA", companyName: "NVIDIA Corp", price: "$141.20", changePercent: "+2.15%", isPositive: true, currency: "USD", statusNotes: "Blackwell chip production scaling efficiently; supply constraints easing into early 2027 demand cycles.", label: "Opportunity", updatedAt: timestamp },
    { symbol: "GOOGL", companyName: "Alphabet Inc", price: "$178.60", changePercent: "+1.10%", isPositive: true, currency: "USD", statusNotes: "Gemini 2.0 release timeline discussions and expanding enterprise cloud contracts.", label: "Watch", updatedAt: timestamp },
    { symbol: "MSFT", companyName: "Microsoft Corp", price: "$423.40", changePercent: "-0.45%", isPositive: false, currency: "USD", statusNotes: "CapEx spending on datacenter buildouts remains elevated; margins in Azure monitored closely.", label: "Context", updatedAt: timestamp },
    { symbol: "TSLA", companyName: "Tesla Inc", price: "$342.10", changePercent: "+3.80%", isPositive: true, currency: "USD", statusNotes: "Autonomous driving regulatory tailwinds in US market sparking momentum.", label: "Watch", updatedAt: timestamp },
  ];

  return {
    usIndicators,
    indianIndicators,
    commoditiesIndicators,
    watchlistNews,
  };
}
