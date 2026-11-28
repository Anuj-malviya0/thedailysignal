"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function GenerateButton() {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const router = useRouter();

  async function handleGenerate(sendEmail: boolean = false) {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/generate?sendEmail=${sendEmail}`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg(sendEmail ? "Generated & sent" : "Briefing updated");
        router.refresh();
      } else {
        setStatusMsg("Failed: " + (data.error || "Unknown error"));
      }
    } catch {
      setStatusMsg("Request error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatusMsg(null), 3500);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {statusMsg && (
        <span className="text-xs text-[#524d43] dark:text-[#a8a29e] bg-[#beb7a4]/20 dark:bg-[#2e2d2b] px-2 py-1 rounded">
          {statusMsg}
        </span>
      )}
      <button
        onClick={() => handleGenerate(false)}
        disabled={loading}
        className="px-3 py-1.5 rounded bg-[#191919] dark:bg-[#fffffc] text-[#fffffc] dark:text-[#191919] text-xs font-medium hover:bg-[#333333] dark:hover:bg-[#e6e6df] transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
      >
        {loading && <Loader2 className="w-3 h-3 animate-spin" />}
        <span>{loading ? "Generating..." : "Generate report"}</span>
      </button>

      <button
        onClick={() => handleGenerate(true)}
        disabled={loading}
        className="px-3 py-1.5 rounded border border-[#beb7a4]/50 dark:border-[#beb7a4]/30 text-[#191919] dark:text-[#f5f5f0] text-xs font-medium hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] transition-colors cursor-pointer disabled:opacity-50"
      >
        Generate & mail
      </button>
    </div>
  );
}
