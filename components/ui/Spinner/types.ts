import type { HTMLAttributes } from "react";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Diameter in pixels. Defaults to 16 (fits inline in buttons/labels). */
  size?: number;
  /** Accessible label announced to screen readers. */
  label?: string;
}

/** Transient props consumed by the styled layer. */
export interface StyledSpinnerProps {
  $size: number;
}
