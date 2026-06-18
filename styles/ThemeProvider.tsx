"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

import { ThemeProvider as StyledThemeProvider } from "styled-components";

import { GlobalStyle } from "./GlobalStyle";
import { theme } from "./theme";

export type ColorScheme = "light" | "dark";

/** Shared storage key — also read by the no-flash script in `app/layout.tsx`. */
export const THEME_STORAGE_KEY = "theme";

type ThemeContextValue = {
  scheme: ColorScheme;
  setScheme: (scheme: ColorScheme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Reads the scheme already applied to <html> by the inline pre-paint script,
 * so React's state starts in sync with what the user actually sees. Falls back
 * to "light" during SSR where there's no DOM.
 */
function getInitialScheme(): ColorScheme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyScheme(scheme: ColorScheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", scheme === "dark");
  root.style.colorScheme = scheme;
}

/**
 * App-wide theme boundary. Provides the styled-components design tokens, injects
 * the global reset + palette once, and exposes light/dark control via context.
 *
 * The scheme lives as a `dark` class on <html> (set pre-paint by the layout
 * script). Because every color token is a `var(--…)`, flipping that class
 * re-themes the app instantly — React state here only tracks the choice for the
 * toggle UI and persists it. Persistence is plain `localStorage`, matching the
 * project's "no database" constraint.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [scheme, setSchemeState] = useState<ColorScheme>(getInitialScheme);

  const setScheme = useCallback((next: ColorScheme) => {
    setSchemeState(next);
    applyScheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore unavailable storage (private mode, etc.).
    }
  }, []);

  const toggle = useCallback(() => {
    setSchemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyScheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore unavailable storage.
      }
      return next;
    });
  }, []);

  // Sync across tabs/windows so the theme stays consistent everywhere.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next = event.newValue === "dark" ? "dark" : "light";
      setSchemeState(next);
      applyScheme(next);
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <ThemeContext.Provider value={{ scheme, setScheme, toggle }}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyle />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
}

/** Access the current scheme and switch between light/dark. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within <ThemeProvider>.");
  }
  return ctx;
}
