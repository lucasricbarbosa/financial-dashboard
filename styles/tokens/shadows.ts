/**
 * Elevation tokens. Soft, layered shadows suited to a light-surface
 * dashboard with cards floating over a muted background.
 */
export const shadows = {
  none: "none",
  sm: "0 1px 2px rgba(15, 23, 42, 0.06)",
  md: "0 4px 12px rgba(15, 23, 42, 0.08)",
  lg: "0 12px 28px rgba(15, 23, 42, 0.12)",
  focus: "0 0 0 3px rgba(37, 99, 235, 0.35)",
} as const;

export type Shadows = typeof shadows;
