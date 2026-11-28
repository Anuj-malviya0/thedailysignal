export type SignalLabel = "Opportunity" | "Watch" | "Risk" | "Context";

export interface SourceItem {
  id: string;
  title: string;
  url: string;
  publisher: string;
  publishedAt: string;
  category: "markets" | "tech" | "world" | "india" | "commodities";
}

export interface BriefStory {
  id: string;
  headline: string;
  explanation: string;
  whyItMatters: string;
  whatToWatchNext?: string;
  label: SignalLabel;
  tags: string[];
  sources: { title: string; url: string; publisher: string }[];
  publishedAt: string;
}

export interface MarketIndicator {
  symbol: string;
  name: string;
  value: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
  market: "US" | "India" | "Commodity" | "FX";
  unit?: string;
  lastUpdated: string;
  sourceLabel: string;
}

export interface StockWatchItem {
  symbol: string;
  companyName: string;
  price: string;
  changePercent: string;
  isPositive: boolean;
  currency: string;
  statusNotes: string;
  label: SignalLabel;
  updatedAt: string;
}

export interface PortfolioHolding {
  id: string;
  symbol: string;
  companyName: string;
  exchange: string;
  currency: string;
  quantity?: number;
  averagePrice?: number;
  notes?: string;
}

export interface DailyReportData {
  id: string;
  reportDate: string;
  title: string;
  summary: string;
  executiveBrief: BriefStory[];
  usMarketPulse: {
    overview: string;
    indicators: MarketIndicator[];
  };
  indianMarketBrief: {
    overview: string;
    indicators: MarketIndicator[];
  };
  goldAndSilver: {
    overview: string;
    indicators: MarketIndicator[];
  };
  techAndAI: BriefStory[];
  worldIntelligence: BriefStory[];
  watchlistNews: StockWatchItem[];
  portfolioNews?: StockWatchItem[];
  thingsToWatchToday: {
    event: string;
    timeOrDate: string;
    impact: string;
    source?: string;
  }[];
  generatedAt: string;
  status: "success" | "partial" | "failed";
}
