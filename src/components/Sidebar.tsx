// src/components/Sidebar.tsx
import React from "react";
import { motion } from "framer-motion";

export type PageKey = "dashboard" | "orders";

interface SidebarProps {
  activePage: PageKey;
  onChangePage: (page: PageKey) => void;
}

type NavItem = { name: string; page?: PageKey; icon: string }; // Added icon for visual appeal
type NavSection = { label: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    label: "Favorites",
    items: [
      { name: "Overview", icon: "🏠" },
      { name: "Projects", icon: "📁" },
    ],
  },
  {
    label: "Dashboards",
    items: [
      { name: "Default", page: "dashboard", icon: "📊" },
      { name: "eCommerce", page: "orders", icon: "🛒" },
      { name: "Projects", icon: "📋" },
      { name: "Online Courses", icon: "📚" },
    ],
  },
  {
    label: "Pages",
    items: [
      { name: "User Profile", icon: "👤" },
      { name: "Overview", icon: "👁️" },
      { name: "Projects", icon: "⚙️" },
      { name: "Campaigns", icon: "📢" },
      { name: "Documents", icon: "📄" },
      { name: "Followers", icon: "⭐" },
      { name: "Account", icon: "🔑" },
      { name: "Corporate", icon: "🏢" },
      { name: "Blog", icon: "✍️" },
      { name: "Social", icon: "🌐" },
    ],
  },
];

export default function Sidebar({ activePage, onChangePage }: SidebarProps) {
  return (
    <motion.aside
      // Entrance animation
      initial={{ x: -64, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="hidden md:flex w-64 flex-col border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex-shrink-0"
    >
      {/* Logo Area */}
      <div className="h-16 flex items-center px-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          {/* Enhanced Logo */}
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-xl shadow-lg">
            <span className="font-serif">V</span>
          </div>
          <span className="font-extrabold text-lg tracking-tight text-neutral-900 dark:text-white">
            Vijay Dashboard
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-4 text-xs scrollbar-thin scrollbar-thumb-neutral-300 dark:scrollbar-thumb-neutral-700 scrollbar-track-transparent">
        {navSections.map((section, sectionIdx) => (
          <motion.div 
            key={section.label} 
            className={`mb-6 ${sectionIdx === 0 ? 'mt-1' : ''}`}
            // Staggering the sections in the sidebar
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + sectionIdx * 0.05 }}
          >
            <p className="px-2 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
              {section.label}
            </p>
            <ul className="space-y-1">
              {section.items.map((item, itemIdx) => {
                const isActive = item.page !== undefined && activePage === item.page;
                return (
                  <motion.li key={item.name} 
                    // Micro-interaction on hover
                    whileHover={{ scale: 1.01, x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <button
                      className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition duration-200 
                      ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30 dark:shadow-indigo-500/20"
                          : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      }`}
                      onClick={() => item.page && onChangePage(item.page)}
                      disabled={!item.page} // Disable pages that don't have a route defined
                    >
                      <span className={`text-base ${isActive ? 'text-white' : 'text-neutral-500 dark:text-neutral-400'}`}>
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.aside>
  );
}