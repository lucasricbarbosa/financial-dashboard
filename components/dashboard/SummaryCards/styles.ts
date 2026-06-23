import styled, { css } from "styled-components";

import { Card } from "@/components";

import type { CardAccent, DeltaTone } from "./types";

/** Responsive auto-fit grid — cards reflow from 4-up down to 1-up. */
export const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(232px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

/** A single KPI card — the shared `Card` surface with the mock's tighter padding. */
export const CardShell = styled(Card)`
  padding: 18px 18px 16px;
`;

export const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

export const CardLabel = styled.span`
  font-size: 13px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/** Maps a card's domain accent to its icon-badge foreground + tinted background. */
const accentStyles = (accent: CardAccent) => css`
  ${({ theme }) => {
    switch (accent) {
      case "income":
        return css`
          color: ${theme.colors.success};
          background: color-mix(
            in oklab,
            ${theme.colors.success} 14%,
            transparent
          );
        `;
      case "expense":
        return css`
          color: ${theme.colors.danger};
          background: color-mix(
            in oklab,
            ${theme.colors.danger} 13%,
            transparent
          );
        `;
      case "balance":
        return css`
          color: ${theme.colors.foreground};
          background: color-mix(
            in oklab,
            ${theme.colors.primary} 16%,
            transparent
          );
        `;
      default:
        return css`
          color: ${theme.colors.mutedForeground};
          background: ${theme.colors.muted};
        `;
    }
  }}
`;

export const IconBadge = styled.span<{ $accent: CardAccent }>`
  width: 34px;
  height: 34px;
  flex: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $accent }) => accentStyles($accent)};
`;

export const Value = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-size: 27px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.tight};
  font-variant-numeric: tabular-nums;
`;

export const Footnote = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 9px;
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/** Maps the delta semantics to a colour: good = success, bad = danger. */
const toneColor = (tone: DeltaTone) => css`
  ${({ theme }) =>
    tone === "good"
      ? theme.colors.success
      : tone === "bad"
        ? theme.colors.danger
        : theme.colors.mutedForeground}
`;

export const Delta = styled.span<{ $tone: DeltaTone }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ $tone }) => toneColor($tone)};

  & > svg {
    flex: none;
  }
`;
