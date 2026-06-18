import type { InputHTMLAttributes } from "react";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  inputSize?: InputSize;
  /** Renders error styling (red border + focus ring). */
  hasError?: boolean;
}

export interface StyledInputProps {
  $size: InputSize;
  $hasError: boolean;
}
