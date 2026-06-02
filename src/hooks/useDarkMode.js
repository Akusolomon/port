import { useState, useEffect } from "react";
import { COLORS } from "../styles/component/page/theme";

/**
 * useDarkMode
 * Manages dark/light mode state, persists preference to localStorage,
 * and applies CSS variables to :root for use across all CSS files.
 */
export function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    const c = dark ? COLORS.dark : COLORS.light;
    const root = document.documentElement;

    root.style.setProperty("--bg", c.bg);
    root.style.setProperty("--surface", c.surface);
    root.style.setProperty("--text", c.text);
    root.style.setProperty("--muted", c.muted);
    root.style.setProperty("--accent", c.accent);
    root.style.setProperty("--accent-soft", c.accentSoft);
    root.style.setProperty("--border", c.border);
    root.style.setProperty("--card-bg", c.cardBg);
    root.style.setProperty("--nav-bg", c.navBg);

    document.body.style.background = c.bg;
    document.body.style.color = c.text;
  }, [dark]);

  const toggle = () => setDark((d) => !d);

  return { dark, toggle };
}
