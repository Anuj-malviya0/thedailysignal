import fs from "fs";
import path from "path";
import os from "os";
import { DailyReportData, PortfolioHolding } from "@/types/report";

// On Vercel serverless / AWS Lambda, the root '/var/task' is read-only.
// Writable storage is located at os.tmpdir() (/tmp).
const isServerless = process.env.VERCEL === "1" || process.env.AWS_LAMBDA_FUNCTION_NAME !== undefined;
const DATA_DIR = isServerless ? path.join(os.tmpdir(), "daily-signal-data") : path.join(process.cwd(), "data");

const REPORTS_FILE = path.join(DATA_DIR, "reports.json");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio.json");
const WATCHLIST_FILE = path.join(DATA_DIR, "watchlist.json");

// In-memory cache fallback in case filesystem is completely locked
let memoryReports: DailyReportData[] = [];
let memoryPortfolio: PortfolioHolding[] = [];

function ensureDirectoryExists() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {
    // Silently continue with memory fallback if directory creation fails
  }
}

export function getStoredReports(): DailyReportData[] {
  ensureDirectoryExists();
  try {
    if (fs.existsSync(REPORTS_FILE)) {
      const raw = fs.readFileSync(REPORTS_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch {}
  return memoryReports;
}

export function saveReport(report: DailyReportData): void {
  ensureDirectoryExists();
  const reports = getStoredReports();
  const filtered = reports.filter((r) => r.id !== report.id && r.reportDate !== report.reportDate);
  filtered.unshift(report);
  memoryReports = filtered;
  try {
    fs.writeFileSync(REPORTS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  } catch {}
}

export function getLatestReport(): DailyReportData | null {
  const reports = getStoredReports();
  return reports.length > 0 ? reports[0] : null;
}

export function getTodayReport(todayDateStr: string): DailyReportData | null {
  const reports = getStoredReports();
  return reports.find((r) => r.reportDate === todayDateStr) || null;
}

export function getReportById(id: string): DailyReportData | null {
  const reports = getStoredReports();
  return reports.find((r) => r.id === id || r.reportDate === id) || null;
}

export function getPortfolioHoldings(): PortfolioHolding[] {
  ensureDirectoryExists();
  const defaults: PortfolioHolding[] = [
    { id: "1", symbol: "NVDA", companyName: "NVIDIA Corp", exchange: "NASDAQ", currency: "USD", notes: "Core AI infrastructure thesis" },
    { id: "2", symbol: "GOOGL", companyName: "Alphabet Inc", exchange: "NASDAQ", currency: "USD", notes: "Search & DeepMind AI" },
    { id: "3", symbol: "RELIANCE", companyName: "Reliance Industries", exchange: "NSE", currency: "INR", notes: "Energy and digital services" },
  ];

  if (memoryPortfolio.length > 0) {
    return memoryPortfolio;
  }

  try {
    if (fs.existsSync(PORTFOLIO_FILE)) {
      return JSON.parse(fs.readFileSync(PORTFOLIO_FILE, "utf-8"));
    }
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(defaults, null, 2), "utf-8");
  } catch {}

  memoryPortfolio = defaults;
  return defaults;
}

export function savePortfolioHoldings(holdings: PortfolioHolding[]): void {
  ensureDirectoryExists();
  memoryPortfolio = holdings;
  try {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(holdings, null, 2), "utf-8");
  } catch {}
}

export function getWatchlist(): string[] {
  ensureDirectoryExists();
  if (!fs.existsSync(WATCHLIST_FILE)) {
    const defaults = ["NVDA", "GOOGL", "MSFT", "AAPL", "TSLA", "META", "TCS", "INFY"];
    fs.writeFileSync(WATCHLIST_FILE, JSON.stringify(defaults, null, 2), "utf-8");
    return defaults;
  }
  try {
    return JSON.parse(fs.readFileSync(WATCHLIST_FILE, "utf-8"));
  } catch {
    return ["NVDA", "GOOGL", "MSFT", "AAPL"];
  }
}
