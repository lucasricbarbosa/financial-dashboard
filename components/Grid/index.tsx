"use client";

import styled from "styled-components";
import type { SpacingToken } from "@/styles/tokens/spacing";

export interface GridProps {
  /** Number of equal columns, or a full grid-template-columns string. */
  $columns?: number | string;
  $gap?: SpacingToken;
  /** Min column width for an auto-fit responsive grid (overrides $columns). */
  $minColumnWidth?: string;
}

/** Responsive CSS grid. Pass `$minColumnWidth` for auto-fitting card grids. */
export const Grid = styled.div<GridProps>`
  display: grid;
  gap: ${({ theme, $gap = "lg" }) => theme.spacing[$gap]};
  grid-template-columns: ${({ $columns = 1, $minColumnWidth }) =>
    $minColumnWidth
      ? `repeat(auto-fit, minmax(${$minColumnWidth}, 1fr))`
      : typeof $columns === "number"
        ? `repeat(${$columns}, 1fr)`
        : $columns};
`;
