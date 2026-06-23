import styled from "styled-components";

import { Card } from "@/components";

export const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

export const ChartCard = styled(Card)`
  padding: 18px 20px 16px;
`;

export const ChartHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const ChartTitle = styled.h3`
  font-size: 15px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  margin-bottom: 2px;
`;

export const ChartSubtitle = styled.p`
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const LegendItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const Swatch = styled.span<{ $color: string; $line?: boolean }>`
  flex: none;
  width: ${({ $line }) => ($line ? "14px" : "9px")};
  height: ${({ $line }) => ($line ? "3px" : "9px")};
  border-radius: ${({ $line }) => ($line ? "2px" : "3px")};
  background: ${({ $color }) => $color};
`;

export const ChartArea = styled.div`
  width: 100%;
  height: 240px;
`;

export const Empty = styled.div`
  height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: ${({ theme }) => theme.colors.mutedForeground};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;

/* ----- Tooltip ----- */

export const TooltipBox = styled.div`
  background: ${({ theme }) => theme.colors.popover};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 10px 12px;
  min-width: 150px;
`;

export const TooltipLabel = styled.div`
  font-size: 12px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.foreground};
  margin-bottom: 6px;
`;

export const TooltipRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.mutedForeground};

  & + & {
    margin-top: 4px;
  }
`;

export const TooltipDot = styled.span<{ $color: string }>`
  width: 9px;
  height: 9px;
  flex: none;
  border-radius: 3px;
  background: ${({ $color }) => $color};
`;

export const TooltipValue = styled.span`
  margin-left: auto;
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.foreground};
`;
