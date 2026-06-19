/**
 * Color tokens — single source of truth, theme-aware via CSS custom properties.
 *
 * The actual color VALUES for both schemes (light + dark) are declared as CSS
 * variables in `GlobalStyle` (`:root` and `.dark`). Here we only reference them
 * through `var(--token)`. The payoff:
 *
 * - Switching theme is a single class toggle on `<html>` — no React re-render
 *   of styled definitions, and no flash of the wrong theme.
 * - SSR output is scheme-agnostic (it emits `var(--token)`, not a resolved
 *   color), so server and client markup always match.
 *
 * Never hardcode hex/oklch in components — always reference `theme.colors.*`.
 */
export const colors = {
  // Surfaces & text (semantic, shadcn-style)
  background: "var(--background)",
  foreground: "var(--foreground)",
  card: "var(--card)",
  cardForeground: "var(--card-foreground)",
  popover: "var(--popover)",
  popoverForeground: "var(--popover-foreground)",

  primary: "var(--primary)",
  primaryHover: "var(--primary-hover)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  secondaryForeground: "var(--secondary-foreground)",
  muted: "var(--muted)",
  mutedForeground: "var(--muted-foreground)",
  accent: "var(--accent)",
  accentForeground: "var(--accent-foreground)",
  destructive: "var(--destructive)",

  border: "var(--border)",
  borderStrong: "var(--border-strong)",
  input: "var(--input)",
  ring: "var(--ring)",
  focusRing: "var(--focus-ring)",
  overlay: "var(--overlay)",

  // Chart palette (for the dashboard visualizations)
  chart1: "var(--chart-1)",
  chart2: "var(--chart-2)",
  chart3: "var(--chart-3)",
  chart4: "var(--chart-4)",
  chart5: "var(--chart-5)",

  // Sidebar (dashboard-only chrome)
  sidebar: "var(--sidebar)",
  sidebarForeground: "var(--sidebar-foreground)",
  sidebarPrimary: "var(--sidebar-primary)",
  sidebarPrimaryForeground: "var(--sidebar-primary-foreground)",
  sidebarAccent: "var(--sidebar-accent)",
  sidebarAccentForeground: "var(--sidebar-accent-foreground)",
  sidebarBorder: "var(--sidebar-border)",
  sidebarRing: "var(--sidebar-ring)",

  // Legacy aliases — kept so the existing component library reads unchanged.
  // `success` = deposits/credit, `danger` = withdraws/debit (domain mapping).
  text: "var(--foreground)",
  textSecondary: "var(--muted-foreground)",
  textInverse: "var(--primary-foreground)",
  surface: "var(--card)",
  surfaceMuted: "var(--muted)",
  danger: "var(--destructive)",
  success: "var(--chart-3)",

  // Status palette — semantic feedback colors shared by toasts, banners, badges.
  // `success`/`danger` above complete the set (deposit-green / withdraw-red).
  warning: "var(--warning)",
  info: "var(--info)",
} as const;

export type Colors = typeof colors;
