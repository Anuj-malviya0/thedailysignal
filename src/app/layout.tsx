import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Newspaper, Archive, TrendingUp, Sliders } from "lucide-react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "The Daily Signal — Intelligence Briefing",
  description: "Minimalist, zero-noise daily intelligence report for global markets, tech, and investments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className="font-sans antialiased text-[#191919] dark:text-[#f5f5f0] bg-[#fffffc] dark:bg-[#191919] min-h-screen flex flex-col selection:bg-[#cbe896] selection:text-[#191919] transition-colors duration-200">
        <ThemeProvider>
          {/* Responsive Notion-style Topbar */}
          <header className="sticky top-0 z-50 bg-[#fffffc]/90 dark:bg-[#191919]/90 backdrop-blur-md border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15">
            <div className="max-w-3xl mx-auto px-3 sm:px-4 h-12 flex items-center justify-between text-sm">
              <Link href="/" className="flex items-center gap-1.5 shrink-0 group">
                <span className="w-5 h-5 rounded bg-[#191919] dark:bg-[#fffffc] text-[#fffffc] dark:text-[#191919] flex items-center justify-center font-bold text-[10px] shrink-0">
                  S
                </span>
                <span className="font-semibold text-xs sm:text-sm tracking-tight text-[#191919] dark:text-[#fffffc] group-hover:text-[#ff7f11] transition-colors whitespace-nowrap">
                  The Daily Signal
                </span>
              </Link>

              <nav className="flex items-center gap-0.5 sm:gap-2 text-xs text-[#5a564e] dark:text-[#a8a29e]">
                <Link
                  href="/"
                  title="Today"
                  className="p-1.5 sm:px-2 sm:py-1 rounded hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors flex items-center gap-1"
                >
                  <Newspaper className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Today</span>
                </Link>
                <Link
                  href="/archive"
                  title="Archive"
                  className="p-1.5 sm:px-2 sm:py-1 rounded hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors flex items-center gap-1"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Archive</span>
                </Link>
                <Link
                  href="/portfolio"
                  title="Portfolio"
                  className="p-1.5 sm:px-2 sm:py-1 rounded hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors flex items-center gap-1"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Portfolio</span>
                </Link>
                <Link
                  href="/settings"
                  title="Settings"
                  className="p-1.5 sm:px-2 sm:py-1 rounded hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors flex items-center gap-1"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Settings</span>
                </Link>

                <div className="pl-1 sm:pl-2 ml-0.5 border-l border-[#beb7a4]/30 dark:border-[#beb7a4]/20 flex items-center">
                  <ThemeToggle />
                </div>
              </nav>
            </div>
          </header>

          {/* Document Body (Centered Notion Page) */}
          <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-12">
            {children}
          </main>

          {/* Minimal Footer */}
          <footer className="border-t border-[#beb7a4]/20 dark:border-[#beb7a4]/15 py-6 sm:py-8 text-center text-xs text-[#8c8577] dark:text-[#78716c]">
            <p>The Daily Signal • Plain, direct information following ASD-STE100 rules.</p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
