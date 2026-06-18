"use client";

import styled from "styled-components";

export interface ContainerProps {
  /** Max content width. Defaults to a comfortable dashboard width. */
  $maxWidth?: string;
  $padded?: boolean;
}

/**
 * Centers page content and constrains its width. The horizontal gutter scales
 * up on larger viewports.
 */
export const Container = styled.div<ContainerProps>`
  width: 100%;
  max-width: ${({ $maxWidth }) => $maxWidth ?? "1200px"};
  margin-inline: auto;
  padding-inline: ${({ theme, $padded = true }) =>
    $padded ? theme.spacing.lg : theme.spacing.none};

  ${({ theme }) => theme.media.md} {
    padding-inline: ${({ theme, $padded = true }) =>
      $padded ? theme.spacing.xl : theme.spacing.none};
  }
`;
