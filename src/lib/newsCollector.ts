import Parser from "rss-parser";
import { SourceItem } from "@/types/report";

const parser = new Parser({
  timeout: 8000,
  headers: {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) TheDailySignal/1.0",
  },
});

interface FeedConfig {
  url: string;
  publisher: string;
  category: "markets" | "tech" | "world" | "india" | "commodities";
}

const RSS_FEEDS: FeedConfig[] = [
  // Tech & AI
  { url: "https://techcrunch.com/category/artificial-intelligence/feed/", publisher: "TechCrunch AI", category: "tech" },
  { url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", publisher: "The Verge", category: "tech" },
  // World & Markets
  { url: "https://feeds.bbci.co.uk/news/business/rss.xml", publisher: "BBC Business", category: "markets" },
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", publisher: "BBC World", category: "world" },
  { url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", publisher: "CNBC Top News", category: "markets" },
];

export async function fetchAllRssNews(): Promise<SourceItem[]> {
  const items: SourceItem[] = [];

  const feedPromises = RSS_FEEDS.map(async (feed) => {
    try {
      const feedData = await parser.parseURL(feed.url);
      const entries = feedData.items.slice(0, 5).map((item, idx) => ({
        id: `${feed.publisher.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${idx}`,
        title: item.title || "Untitled",
        url: item.link || "#",
        publisher: feed.publisher,
        publishedAt: item.isoDate || item.pubDate || new Date().toISOString(),
        category: feed.category,
      }));
      return entries;
    } catch {
      return [];
    }
  });

  const results = await Promise.allSettled(feedPromises);
  for (const res of results) {
    if (res.status === "fulfilled") {
      items.push(...res.value);
    }
  }

  // Deduplicate by URL or title
  const seenUrls = new Set<string>();
  const deduplicated: SourceItem[] = [];

  for (const item of items) {
    if (item.url && !seenUrls.has(item.url)) {
      seenUrls.add(item.url);
      deduplicated.push(item);
    }
  }

  return deduplicated;
}
