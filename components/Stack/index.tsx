"use client";

import styled from "styled-components";
import type { Property } from "csstype";
import type { SpacingToken } from "@/styles/tokens/spacing";

export interface StackProps {
  /** Space between children. */
  $gap?: SpacingToken;
  $align?: Property.AlignItems;
  $justify?: Property.JustifyContent;
}

/** Vertical stack — the most common layout: children flowing top-to-bottom. */
export const Stack = styled.div<StackProps>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align = "stretch" }) => $align};
  justify-content: ${({ $justify = "flex-start" }) => $justify};
  gap: ${({ theme, $gap = "md" }) => theme.spacing[$gap]};
`;
