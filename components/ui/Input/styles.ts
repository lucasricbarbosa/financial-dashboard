import styled, { css } from "styled-components";
import type { DefaultTheme } from "styled-components";

import type { InputSize, StyledInputProps } from "./types";

const sizeStyles = (
  theme: DefaultTheme,
): Record<InputSize, ReturnType<typeof css>> => ({
  sm: css`
    height: 32px;
    padding-inline: ${theme.spacing.sm};
    font-size: ${theme.typography.sizes.sm};
  `,
  md: css`
    height: 40px;
    padding-inline: ${theme.spacing.md};
    font-size: ${theme.typography.sizes.sm};
  `,
  lg: css`
    height: 48px;
    padding-inline: ${theme.spacing.md};
    font-size: ${theme.typography.sizes.md};
  `,
});

export const StyledInput = styled.input<StyledInputProps>`
  width: 100%;
  border: 1px solid
    ${({ theme, $hasError }) =>
      $hasError ? theme.colors.danger : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;

  ${({ theme, $size }) => sizeStyles(theme)[$size]}

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.danger : theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.focusRing};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.surfaceMuted};
    opacity: 0.7;
    cursor: not-allowed;
  }
`;
