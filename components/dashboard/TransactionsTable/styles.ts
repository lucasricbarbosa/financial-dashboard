import styled, { css } from "styled-components";

import type { StyledAlignProps, StyledByTypeProps } from "./types";

/** Card shell — mirrors the reference: bordered, soft shadow, clipped corners. */
export const Card = styled.section`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  overflow: hidden;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Title = styled.h2`
  font-size: ${({ theme }) => theme.typography.sizes.md};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.tight};
`;

export const Subtitle = styled.p`
  margin-top: 2px;
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/** Horizontal scroll keeps the table usable on narrow viewports. */
export const ScrollArea = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  /*
   * Fixed layout: column widths come from the <colgroup>, not the cell
   * contents, so the table doesn't reflow as values change between pages.
   * Below this width the columns would crush, so we scroll instead (see
   * ScrollArea); the declared widths sum to it and scale up proportionally.
   */
  table-layout: fixed;
  min-width: 820px;
`;

export const HeadRow = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Th = styled.th<StyledAlignProps>`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
  text-align: ${({ $align }) => $align ?? "left"};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.wide};
  color: ${({ theme }) => theme.colors.mutedForeground};
  white-space: nowrap;
`;

export const Row = styled.tr`
  transition: background-color 0.1s ease;

  &:not(:last-child) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  &:hover {
    background: ${({ theme }) => theme.colors.muted};
  }
`;

export const Td = styled.td<StyledAlignProps>`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
  text-align: ${({ $align }) => $align ?? "left"};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.foreground};
  /* Keep cells single-line and truncate overflow so fixed widths hold. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/** Monospaced, muted cell for date and state. */
export const MonoCell = styled(Td)`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const AccountCell = styled(Td)`
  font-weight: ${({ theme }) => theme.typography.weights.medium};
`;

export const MutedCell = styled(Td)`
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/** Maps a transaction type to its domain colour (credit = success, debit = danger). */
const typeColor = (type: StyledByTypeProps["$type"]) => css`
  ${({ theme }) =>
    type === "deposit" ? theme.colors.success : theme.colors.danger}
`;

/** Deposit/withdraw pill — tinted background, domain-coloured text. */
export const TypeBadge = styled.span<StyledByTypeProps>`
  display: inline-flex;
  align-items: center;
  height: 23px;
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ $type }) => typeColor($type)};
  background: ${({ $type, theme }) =>
    `color-mix(in oklab, ${
      $type === "deposit" ? theme.colors.success : theme.colors.danger
    } 14%, transparent)`};
`;

/** Right-aligned, monospaced amount — green for credits, red for debits. */
export const Amount = styled(Td)<StyledByTypeProps>`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  font-variant-numeric: tabular-nums;
  color: ${({ $type }) => typeColor($type)};
`;

/** Footer holds the result range and the pagination control. */
export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const RangeLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/** Empty state shown when no rows match (e.g. future filters exclude everything). */
export const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  ${({ theme }) => theme.spacing.lg};
`;

export const EmptyIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.muted};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const EmptyTitle = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
`;

export const EmptyText = styled.p`
  max-width: 280px;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.mutedForeground};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
`;
