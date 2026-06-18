/**
 * Border-radius tokens. `pill` for fully rounded controls (chips, badges),
 * `full` for circular elements (avatars).
 */
export const borderRadius = {
  none: "0",
  sm: "6px",
  md: "10px",
  lg: "16px",
  pill: "999px",
  full: "50%",
} as const;

export type BorderRadius = typeof borderRadius;
