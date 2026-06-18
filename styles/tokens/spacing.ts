/**
 * Spacing scale (4px base). Use for padding, margin, gap — anywhere a
 * length controls rhythm. Keeps vertical/horizontal rhythm consistent.
 */
export const spacing = {
  none: "0",
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  xxxl: "64px",
} as const;

export type Spacing = typeof spacing;
export type SpacingToken = keyof Spacing;
