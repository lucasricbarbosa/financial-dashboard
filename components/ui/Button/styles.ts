import styled, { css } from "styled-components";
import type { DefaultTheme } from "styled-components";

import type { ButtonSize, ButtonVariant, StyledButtonProps } from "./types";

const sizeStyles = (
  theme: DefaultTheme,
): Record<ButtonSize, ReturnType<typeof css>> => ({
  sm: css`
    height: 32px;
    padding-inline: ${theme.spacing.md};
    font-size: ${theme.typography.sizes.sm};
  `,
  md: css`
    height: 40px;
    padding-inline: ${theme.spacing.lg};
    font-size: ${theme.typography.sizes.sm};
  `,
  lg: css`
    height: 48px;
    padding-inline: ${theme.spacing.xl};
    font-size: ${theme.typography.sizes.md};
  `,
});

const variantStyles = (
  theme: DefaultTheme,
): Record<ButtonVariant, ReturnType<typeof css>> => ({
  primary: css`
    background-color: ${theme.colors.primary};
    color: ${theme.colors.textInverse};
    &:hover:not(:disabled) {
      background-color: ${theme.colors.primaryHover};
    }
  `,
  secondary: css`
    background-color: ${theme.colors.surface};
    color: ${theme.colors.text};
    border-color: ${theme.colors.border};
    &:hover:not(:disabled) {
      background-color: ${theme.colors.surfaceMuted};
      border-color: ${theme.colors.borderStrong};
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${theme.colors.text};
    &:hover:not(:disabled) {
      background-color: ${theme.colors.surfaceMuted};
    }
  `,
  danger: css`
    background-color: ${theme.colors.danger};
    color: ${theme.colors.textInverse};
    &:hover:not(:disabled) {
      filter: brightness(0.92);
    }
  `,
});

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    filter 0.18s ease;

  ${({ theme, $size }) => sizeStyles(theme)[$size]}
  ${({ theme, $variant }) => variantStyles(theme)[$variant]}

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;
