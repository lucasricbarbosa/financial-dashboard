"use client";

import { StyledButton } from "./styles";
import type { ButtonProps } from "./types";

export type { ButtonProps, ButtonVariant, ButtonSize } from "./types";

/**
 * Base button. Public API uses plain props (`variant`, `size`, `fullWidth`);
 * they're mapped to transient props internally so nothing leaks to the DOM.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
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
      {...rest}
    >
      {children}
    </StyledButton>
  );
}
