import styled from "styled-components";

/**
 * The shared surface primitive for the dashboard: a bordered, softly shadowed,
 * rounded panel on the `card` background. Summary cards, chart panels, and the
 * transactions table all sit on this so they read as one family.
 *
 * It carries no inner padding by default — panels with their own header/footer
 * borders (table) manage spacing themselves, while simple panels add it via the
 * `$pad` prop. `overflow: hidden` clips children to the rounded corners.
 */
export const Card = styled.section<{ $pad?: boolean }>`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  overflow: hidden;
  padding: ${({ $pad, theme }) => ($pad ? theme.spacing.lg : "0")};
`;

/** Card header row — title/description on the left, optional actions on the right. */
export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const CardTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.sizes.md};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.tight};
`;

export const CardDescription = styled.p`
  margin-top: 2px;
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;
