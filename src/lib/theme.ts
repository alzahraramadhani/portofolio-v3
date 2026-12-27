import type { ThemeMode } from "@/types/portfolio";

export const THEME_STORAGE_KEY = "portfolio.theme";

export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('color-scheme',t);}catch(e){}})();`;

export function detectInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("color-scheme");
  if (attr === "light" || attr === "dark") return attr;
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore storage access errors
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute("color-scheme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage access errors
  }
}
