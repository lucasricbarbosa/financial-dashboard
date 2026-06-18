/**
 * Breakpoint tokens + ready-to-use media query helpers.
 *
 * Usage in a styled component:
 *   ${({ theme }) => theme.media.md} { ... }
 */
export const breakpoints = {
  sm: "480px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
} as const;

export type Breakpoints = typeof breakpoints;
export type BreakpointToken = keyof Breakpoints;

/** `min-width` media queries, mobile-first. */
export const media = {
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
} as const;

export type Media = typeof media;
