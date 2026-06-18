"use client";

import { forwardRef } from "react";

import { StyledInput } from "./styles";
import type { InputProps } from "./types";

export type { InputProps, InputSize } from "./types";

/**
 * Base text input. `forwardRef` so it plugs into form libraries and native
 * focus management. Sizing/error are exposed as plain props and mapped to
 * transient props internally.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { inputSize = "md", hasError = false, ...rest },
  ref,
) {
  return (
    <StyledInput
      ref={ref}
      $size={inputSize}
      $hasError={hasError}
      aria-invalid={hasError || undefined}
      {...rest}
    />
  );
});
