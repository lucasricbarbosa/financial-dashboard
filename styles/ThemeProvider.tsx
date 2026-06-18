"use client";

import type { ReactNode } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { theme } from "./theme";
import { GlobalStyle } from "./GlobalStyle";

/**
 * App-wide theme boundary. Provides the design tokens to every styled
 * component via context and injects the global reset once.
 *
 * Client component because styled-components' context and `createGlobalStyle`
 * run on the client. It sits *inside* the SSR style registry (see
 * `lib/registry.tsx`) so the styles are still collected during server render.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <StyledThemeProvider theme={theme}>
      <GlobalStyle />
      {children}
    </StyledThemeProvider>
  );
}
