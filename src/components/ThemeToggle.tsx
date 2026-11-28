"use client";

import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-1.5 rounded text-[#5a564e] dark:text-[#a8a29e] hover:bg-[#beb7a4]/20 dark:hover:bg-[#2e2d2b] hover:text-[#191919] dark:hover:text-[#fffffc] transition-colors cursor-pointer"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <Sun className="w-3.5 h-3.5 text-[#ff7f11]" />
      ) : (
        <Moon className="w-3.5 h-3.5" />
      )}
    </button>
  );
}
