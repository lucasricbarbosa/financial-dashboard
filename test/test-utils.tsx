import type { ReactElement, ReactNode } from "react";

import { render } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { ToastProvider } from "@/components";
import { theme } from "@/styles/theme";

/**
 * Mirrors the app's root providers for tests: the styled-components
 * ThemeProvider (so `${({ theme }) => ...}` tokens resolve) plus the
 * ToastProvider (so components that call `useToast` — e.g. via `useLogin` /
 * `useLogout` — render without throwing).
 */
function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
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
