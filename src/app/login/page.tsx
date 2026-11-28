"use client";

import { useState, Suspense } from "react";
import { Lock, ArrowRight, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (data.success) {
        const from = searchParams.get("from") || "/";
        router.push(from);
        router.refresh();
      } else {
        setError(data.error || "Incorrect password");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-sm w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-[#cbe896]/30 dark:bg-[#cbe896]/15 border border-[#cbe896] mx-auto flex items-center justify-center text-[#2d4013] dark:text-[#cbe896]">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#191919] dark:text-[#f5f5f0]">
            The Daily Signal
          </h1>
          <p className="text-xs text-[#736d62] dark:text-[#a8a29e]">
            This personal intelligence briefing is password-protected.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Enter access password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full px-3 py-2 text-sm rounded border border-[#beb7a4]/50 dark:border-[#beb7a4]/30 bg-transparent text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
            />
          </div>

          {error && (
            <p className="text-xs text-[#ff1b1c] text-center font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 rounded bg-[#191919] dark:bg-[#fffffc] text-[#fffffc] dark:text-[#191919] text-xs font-semibold hover:bg-[#333333] dark:hover:bg-[#e6e6df] transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Unlock Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-xs text-[#8c8577]">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
