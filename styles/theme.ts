import { colors } from "./tokens/colors";
import { spacing } from "./tokens/spacing";
import { typography } from "./tokens/typography";
import { breakpoints, media } from "./tokens/breakpoints";
import { shadows } from "./tokens/shadows";
import { borderRadius } from "./tokens/borderRadius";

/**
 * The single theme object consumed via styled-components' ThemeProvider.
 * Every component reads design values from here (`${({ theme }) => ...}`),
 * so there are no hardcoded colors/spacing/etc. scattered across the app.
 */
export const theme = {
  colors,
  spacing,
  typography,
  breakpoints,
  media,
  shadows,
  borderRadius,
} as const;

export type Theme = typeof theme;
