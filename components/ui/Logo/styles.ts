import styled from "styled-components";

/**
 * The mark inherits `var(--foreground)` by default, so it renders a darker tint
 * on the light theme and a lighter one on the dark theme automatically. `fill`
 * is driven by `currentColor`, so a consumer can recolor it by passing `color`
 * (e.g. to sit on a colored surface).
 */
export const StyledLogo = styled.svg`
  display: block;
  flex: none;
  color: ${({ theme }) => theme.colors.foreground};
  fill: currentColor;
`;
