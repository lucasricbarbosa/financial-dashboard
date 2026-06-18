"use client";

import { Spinner } from "../Spinner";
import { StyledButton } from "./styles";
import type { ButtonProps } from "./types";

export type { ButtonProps, ButtonVariant, ButtonSize } from "./types";

/**
 * Base button. Public API uses plain props (`variant`, `size`, `fullWidth`,
 * `loading`); they're mapped to transient props internally so nothing leaks to
 * the DOM. While `loading`, the button is disabled and shows a spinner ahead of
 * its label.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner size={16} aria-hidden />}
      {children}
    </StyledButton>
  );
}
