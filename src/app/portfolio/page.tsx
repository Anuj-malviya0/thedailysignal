"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Plus, Trash2, ShieldCheck, Loader2 } from "lucide-react";

interface Holding {
  id: string;
  symbol: string;
  companyName: string;
  exchange: string;
  currency: string;
  notes?: string;
}

export default function PortfolioPage() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(true);
  const [symbol, setSymbol] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [exchange, setExchange] = useState("NASDAQ");
  const [notes, setNotes] = useState("");

  // Load holdings from API on mount
  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHoldings(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function syncHoldings(updated: Holding[]) {
    setHoldings(updated);
    try {
      await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
    } catch {}
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!symbol.trim()) return;
    const newHolding: Holding = {
      id: Date.now().toString(),
      symbol: symbol.toUpperCase().trim(),
      companyName: companyName.trim() || symbol.toUpperCase().trim(),
      exchange,
      currency: exchange === "NSE" || exchange === "BSE" ? "INR" : "USD",
      notes: notes.trim(),
    };
    syncHoldings([...holdings, newHolding]);
    setSymbol("");
    setCompanyName("");
    setNotes("");
  }

  function handleRemove(id: string) {
    syncHoldings(holdings.filter((h) => h.id !== id));
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15 pb-4">
        <h1 className="text-2xl font-bold text-[#191919] dark:text-[#f5f5f0] tracking-tight flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#191919] dark:text-[#f5f5f0]" />
          <span>My Portfolio & Tracked Assets</span>
        </h1>
        <p className="text-xs text-[#736d62] dark:text-[#a8a29e] mt-1">
          Assets added here are permanently saved and used by the briefing engine to find relevant catalysts and earnings news.
        </p>
      </div>

      <div className="p-3.5 rounded-md bg-[#cbe896]/20 dark:bg-[#cbe896]/10 border-l-4 border-[#cbe896] dark:border-[#cbe896] flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-[#2d4013] dark:text-[#cbe896] shrink-0 mt-0.5" />
        <div className="text-xs text-[#191919] dark:text-[#f5f5f0] leading-relaxed">
          <strong>Persistent & Private:</strong> Your portfolio items are saved to your local storage data file and used automatically for every morning report run.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Holdings List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-semibold text-[#191919] dark:text-[#f5f5f0]">
            Tracked Assets ({holdings.length})
          </h2>

          {loading ? (
            <div className="flex items-center gap-2 text-xs text-[#736d62] dark:text-[#a8a29e] py-6">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading tracked holdings...
            </div>
          ) : holdings.length === 0 ? (
            <div className="p-6 border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 rounded text-xs text-[#8c8577] dark:text-[#78716c] text-center">
              No assets in your portfolio yet. Add one using the form.
            </div>
          ) : (
            <div className="space-y-2.5">
              {holdings.map((h) => (
                <div
                  key={h.id}
                  className="p-3.5 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#191919] dark:text-[#f5f5f0]">
                        {h.symbol}
                      </span>
                      <span className="text-[10px] font-mono bg-[#beb7a4]/20 dark:bg-[#2e2d2b] text-[#524d43] dark:text-[#a8a29e] px-1.5 py-0.5 rounded">
                        {h.exchange} • {h.currency}
                      </span>
                    </div>
                    <div className="text-xs text-[#736d62] dark:text-[#a8a29e] mt-0.5">
                      {h.companyName}
                    </div>
                    {h.notes && (
                      <div className="text-xs text-[#524d43] dark:text-[#d6d3d1] italic mt-1">
                        Thesis: {h.notes}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleRemove(h.id)}
                    className="text-[#8c8577] hover:text-[#ff1b1c] p-1.5 transition-colors cursor-pointer"
                    title="Remove asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Asset Form */}
        <div className="p-4 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] h-fit space-y-3">
          <h2 className="text-sm font-semibold text-[#191919] dark:text-[#f5f5f0] flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-[#ff7f11]" /> Add Tracked Asset
          </h2>
          <form onSubmit={handleAdd} className="space-y-3 text-xs">
            <div>
              <label className="block text-[#524d43] dark:text-[#a8a29e] font-medium mb-1">
                Symbol *
              </label>
              <input
                type="text"
                placeholder="e.g. AAPL, INFY"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                required
                className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-2.5 py-1.5 text-xs bg-transparent text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
              />
            </div>
            <div>
              <label className="block text-[#524d43] dark:text-[#a8a29e] font-medium mb-1">
                Company / Name
              </label>
              <input
                type="text"
                placeholder="e.g. Apple Inc"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-2.5 py-1.5 text-xs bg-transparent text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
              />
            </div>
            <div>
              <label className="block text-[#524d43] dark:text-[#a8a29e] font-medium mb-1">
                Exchange
              </label>
              <select
                value={exchange}
                onChange={(e) => setExchange(e.target.value)}
                className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-2.5 py-1.5 text-xs bg-[#fffffc] dark:bg-[#202020] text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
              >
                <option value="NASDAQ">NASDAQ (USD)</option>
                <option value="NYSE">NYSE (USD)</option>
                <option value="NSE">NSE (INR)</option>
                <option value="BSE">BSE (INR)</option>
              </select>
            </div>
            <div>
              <label className="block text-[#524d43] dark:text-[#a8a29e] font-medium mb-1">
                Investment Thesis / Notes
              </label>
              <textarea
                placeholder="Key drivers to monitor..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-2.5 py-1.5 text-xs bg-transparent text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
              />
            </div>
            <button
              type="submit"
              className="w-full mt-2 bg-[#191919] dark:bg-[#fffffc] text-[#fffffc] dark:text-[#191919] font-medium py-2 rounded text-xs hover:bg-[#333333] dark:hover:bg-[#e6e6df] transition-colors cursor-pointer"
            >
              Add to Portfolio
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
