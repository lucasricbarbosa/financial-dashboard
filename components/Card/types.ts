import type { SpacingToken } from "@/styles/tokens/spacing";

export type CardElevation = "sm" | "md" | "lg";

export interface CardProps {
  /** Shadow depth. */
  $elevation?: CardElevation;
  /** Inner padding. */
  $padding?: SpacingToken;
}
