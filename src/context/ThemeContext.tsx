// src/context/ThemeContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * 🌙 Theme Context
 * Manages the global theme state (light or dark) and persists it to localStorage.
 */

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check local storage for a preferred theme or default to 'light'
    const stored = localStorage.getItem("theme") as Theme | null;
    // Check system preference if no stored value exists
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (stored) return stored;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    // Apply or remove the 'dark' class on the root HTML element
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");

    // Persist the theme choice
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);