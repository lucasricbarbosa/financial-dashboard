"use client";

import styled from "styled-components";
import type { SpacingToken } from "@/styles/tokens/spacing";

export interface SectionProps {
  /** Vertical padding (block). */
  $spacing?: SpacingToken;
}

/** Semantic page section with consistent vertical rhythm. */
export const Section = styled.section<SectionProps>`
  padding-block: ${({ theme, $spacing = "xl" }) => theme.spacing[$spacing]};
`;
