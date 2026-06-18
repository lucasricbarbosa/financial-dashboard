import { StyledSpinner } from "./styles";
import type { SpinnerProps } from "./types";

export type { SpinnerProps } from "./types";

/**
 * Indeterminate loading spinner. Inherits `currentColor`, so drop it inside any
 * element and it picks up the right tint. `role="status"` + a visually implicit
 * label keep it accessible.
 */
export function Spinner({
  size = 16,
  label = "Loading",
  ...rest
}: SpinnerProps) {
  return (
    <StyledSpinner
      $size={size}
      role="status"
      aria-live="polite"
      aria-label={label}
      {...rest}
    />
  );
}
