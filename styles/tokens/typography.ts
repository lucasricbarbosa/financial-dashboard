/**
 * Typography tokens.
 *
 * `fontFamily` references the CSS variables injected by `next/font` in the
 * root layout, so we keep Next's font optimization (self-hosting, no layout
 * shift) while consuming the fonts through styled-components.
 */
export const typography = {
  fontFamily: {
    sans: "var(--font-geist-sans), system-ui, -apple-system, Arial, sans-serif",
    mono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  sizes: {
    xs: "12px",
    sm: "14px",
    md: "16px",
    lg: "20px",
    xl: "28px",
    xxl: "40px",
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },
  letterSpacings: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.02em",
  },
} as const;

export type Typography = typeof typography;
