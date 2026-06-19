import styled, { css } from "styled-components";

import type { StyledPageButtonProps } from "./types";

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  flex-wrap: wrap;
`;

/** Shared circular control geometry for chevrons and page numbers. */
const controlBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.foreground};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-variant-numeric: tabular-nums;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.muted};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

/** Prev / Next chevron buttons. */
export const Control = styled.button`
  ${controlBase}
`;

/** Numbered page button. Active = filled dark, light text. */
export const PageButton = styled.button<StyledPageButtonProps>`
  ${controlBase}
  font-weight: ${({ theme, $active }) =>
    $active
      ? theme.typography.weights.semibold
      : theme.typography.weights.medium};

  ${({ theme, $active }) =>
    $active &&
    css`
      background: ${theme.colors.foreground};
      border-color: ${theme.colors.foreground};
      color: ${theme.colors.background};
      cursor: default;

      &:hover:not(:disabled) {
        background: ${theme.colors.foreground};
      }
    `}
`;
