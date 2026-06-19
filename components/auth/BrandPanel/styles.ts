import styled from "styled-components";

/*
 * Bespoke values for the branded panel. The panel is always the dark gradient
 * regardless of the active theme, so these decorative gradient stops and
 * on-dark text tints are local to it rather than global tokens.
 */
const GRADIENT_MID = "oklch(0.26 0.05 262)";
const GRADIENT_END = "oklch(0.21 0.04 266)";
const ON_DARK = "oklch(0.98 0.003 248)";
const ON_DARK_MUTED = "oklch(0.85 0.01 248 / 0.7)";
const ON_DARK_FAINT = "oklch(0.85 0.01 248 / 0.55)";
const GLASS_BG = "oklch(1 0 0 / 0.06)";
const GLASS_BORDER = "oklch(1 0 0 / 0.1)";

/** Right pane. Hidden below `lg`, where the layout collapses to the form only. */
export const Panel = styled.aside`
  display: none;

  ${({ theme }) => theme.media.lg} {
    flex: 1 1 0;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 52px;
    background-image: url("/login-aside-img.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      background-color: ${({ theme }) => theme.colors.primary};
      mix-blend-mode: multiply; /* dá o tom esverdeado sobre a imagem */
      pointer-events: none;
      opacity: 0.7;
    }
  }
`;

/** Soft radial glow, top-right (primary tint). */
export const GlowTop = styled.div`
  position: absolute;
  top: -120px;
  right: -80px;
  width: 420px;
  height: 420px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: radial-gradient(
    circle,
    ${({ theme }) => theme.colors.primary} 0%,
    transparent 68%
  );
  opacity: 0.22;
`;

/** Soft radial glow, bottom-left (positive/green tint). */
export const GlowBottom = styled.div`
  position: absolute;
  bottom: -140px;
  left: -60px;
  width: 360px;
  height: 360px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: radial-gradient(
    circle,
    ${({ theme }) => theme.colors.chart3} 0%,
    transparent 70%
  );
  opacity: 0.16;
`;

export const Eyebrow = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  color: ${ON_DARK};

  span {
    font-size: ${({ theme }) => theme.typography.sizes.sm};
    font-weight: ${({ theme }) => theme.typography.weights.medium};
    letter-spacing: 0.04em;
    text-transform: uppercase;
    opacity: 0.85;
  }
`;

export const Center = styled.div`
  position: relative;
`;

export const Headline = styled.p`
  font-size: 34px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: -0.03em;
  line-height: 1.18;
  color: ${ON_DARK};
  max-width: 440px;
`;

export const Stats = styled.div`
  display: flex;
  gap: 14px;
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

export const StatCard = styled.div`
  flex: 1;
  background: ${GLASS_BG};
  border: 1px solid ${GLASS_BORDER};
  border-radius: 13px;
  padding: 16px 18px;
  backdrop-filter: blur(4px);
`;

export const StatLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  color: ${ON_DARK_MUTED};
  margin-bottom: 5px;
`;

export const StatValue = styled.div<{ $accent?: boolean }>`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-size: 22px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $accent }) => ($accent ? theme.colors.primary : ON_DARK)};
`;

export const Footnote = styled.div`
  position: relative;
  font-size: 12.5px;
  color: ${ON_DARK_FAINT};
`;
