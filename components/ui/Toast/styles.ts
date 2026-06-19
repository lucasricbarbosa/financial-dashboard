import styled, { css, keyframes } from "styled-components";
import type { DefaultTheme } from "styled-components";

import type { StyledToastProps, ToastVariant } from "./types";

/** Resolves the accent color for a variant from the theme's status palette. */
const accentColor = (theme: DefaultTheme, variant: ToastVariant) => {
  switch (variant) {
    case "success":
      return theme.colors.success;
    case "error":
      return theme.colors.danger;
    case "warning":
      return theme.colors.warning;
    case "info":
      return theme.colors.info;
  }
};

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(16px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateX(16px) scale(0.98);
  }
`;

/**
 * Fixed stack of toasts, top of the viewport. `pointer-events: none` lets
 * clicks pass through the empty gaps; individual cards re-enable them.
 * Mobile-first: spans the full width on phones, then settles into a fixed-width
 * top-right column from the `sm` breakpoint up.
 */
export const Viewport = styled.ol`
  position: fixed;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  left: ${({ theme }) => theme.spacing.md};
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;
  pointer-events: none;

  ${({ theme }) => theme.media.sm} {
    top: ${({ theme }) => theme.spacing.lg};
    right: ${({ theme }) => theme.spacing.lg};
    left: auto;
    width: 380px;
  }
`;

export const ToastCard = styled.li<StyledToastProps>`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.popover};
  color: ${({ theme }) => theme.colors.popoverForeground};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid
    ${({ theme, $variant }) => accentColor(theme, $variant)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  pointer-events: auto;
  animation: ${({ $leaving }) => ($leaving ? slideOut : slideIn)} 0.2s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({ $leaving }) =>
      $leaving &&
      css`
        opacity: 0;
      `}
  }
`;

export const IconWrap = styled.span<{ $variant: ToastVariant }>`
  display: flex;
  flex-shrink: 0;
  margin-top: 1px;
  color: ${({ theme, $variant }) => accentColor(theme, $variant)};
`;

export const Body = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Title = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: ${({ theme }) => theme.typography.lineHeights.tight};
`;

export const Description = styled.p`
  margin-top: ${({ theme }) => theme.spacing.xs};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.mutedForeground};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
`;

export const CloseButton = styled.button`
  display: flex;
  flex-shrink: 0;
  /* Negative offsets pull the hit-area flush with the card edge. */
  margin-top: -${({ theme }) => theme.spacing.xs};
  margin-right: -${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.mutedForeground};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.foreground};
    background-color: ${({ theme }) => theme.colors.muted};
  }
`;
