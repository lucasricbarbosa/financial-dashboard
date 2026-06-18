"use client";

import styled from "styled-components";
import type { Property } from "csstype";
import type { SpacingToken } from "@/styles/tokens/spacing";

export interface FlexProps {
  $direction?: Property.FlexDirection;
  $align?: Property.AlignItems;
  $justify?: Property.JustifyContent;
  $wrap?: Property.FlexWrap;
  $gap?: SpacingToken;
  $inline?: boolean;
}

/** General-purpose flexbox primitive driven entirely by theme tokens. */
export const Flex = styled.div<FlexProps>`
  display: ${({ $inline }) => ($inline ? "inline-flex" : "flex")};
  flex-direction: ${({ $direction = "row" }) => $direction};
  align-items: ${({ $align = "stretch" }) => $align};
  justify-content: ${({ $justify = "flex-start" }) => $justify};
  flex-wrap: ${({ $wrap = "nowrap" }) => $wrap};
  gap: ${({ theme, $gap = "none" }) => theme.spacing[$gap]};
`;
