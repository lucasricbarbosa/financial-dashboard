import type { ReactElement, ReactNode } from "react";

import { render } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { theme } from "@/styles/theme";

/**
 * Wraps the styled-components ThemeProvider so components that read
 * `${({ theme }) => ...}` resolve their tokens during tests.
 */
function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

/** `render` with the design-system theme always in context. */
export function renderWithTheme(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) {
  return render(ui, { wrapper: Providers, ...options });
}

// Re-export the rest of RTL so tests import from one place.
export * from "@testing-library/react";
