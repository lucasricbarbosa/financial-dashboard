/**
 * Color tokens — single source of truth for the palette.
 *
 * Tuned for a financial dashboard: a trustworthy blue as primary, plus
 * semantic colors that map to domain concepts (success = deposits/credit,
 * danger = withdraws/debit). Never hardcode hex values in components — always
 * reference `theme.colors.*`.
 */
export const colors = {
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  secondary: "#7c3aed",
  secondaryHover: "#6d28d9",

  success: "#16a34a",
  warning: "#d97706",
  danger: "#dc2626",
  info: "#0ea5e9",

  background: "#f6f7f9",
  surface: "#ffffff",
  surfaceMuted: "#f1f5f9",

  text: "#0f172a",
  textSecondary: "#64748b",
  textInverse: "#ffffff",

  border: "#e2e8f0",
  borderStrong: "#cbd5e1",

  overlay: "rgba(15, 23, 42, 0.45)",
  focusRing: "rgba(37, 99, 235, 0.35)",
} as const;

export type Colors = typeof colors;
