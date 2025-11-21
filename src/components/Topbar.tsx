import React from "react";
import { useTheme } from "../context/ThemeContext";
import type { PageKey } from "./Sidebar";
import { motion } from "framer-motion";

interface TopbarProps {
  activePage: PageKey;
}

export default function Topbar({ activePage }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();

  const pageLabel =
    activePage === "dashboard" ? "Default" : "Order List (eCommerce)";

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs md:text-sm">
        <span className="text-neutral-500 dark:text-neutral-400">
          Dashboards
        </span>
        <span className="text-neutral-400">/</span>
        <span className="font-medium">{pageLabel}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-xs text-neutral-500 dark:text-neutral-400 min-w-[200px]">
          <span className="mr-2">🔍</span>
          <input
            className="bg-transparent outline-none flex-1 text-xs"
            placeholder="Search"
          />
        </div>

        {/* Theme toggle */}
        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.85, rotate: 90 }}
          className="h-8 w-8 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition"
          aria-label="Toggle theme"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </motion.button>

        {/* Dummy icons */}
        <button className="h-8 w-8 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition">
          🔁
        </button>
        <button className="h-8 w-8 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition">
          🔔
        </button>

        {/* Avatar */}
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400" />
      </div>
    </header>
  );
}
