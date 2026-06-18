import styled, { keyframes } from "styled-components";

import type { StyledSpinnerProps } from "./types";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/**
 * A minimal ring spinner. `currentColor` for the ring means it inherits the
 * text color of whatever it sits in (e.g. a button), so it needs no theme prop.
 */
export const StyledSpinner = styled.span<StyledSpinnerProps>`
  display: inline-block;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  opacity: 0.85;
  animation: ${spin} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 1.4s;
  }
`;
