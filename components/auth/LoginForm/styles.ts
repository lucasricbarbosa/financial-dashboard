import styled from "styled-components";

/** The form column, capped to the design's comfortable reading width. */
export const Form = styled.form`
  width: 100%;
  max-width: 392px;
`;

/** Logo lockup: rounded brand mark + wordmark. */
export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

export const BrandName = styled.span`
  font-size: 19px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: -0.02em;
`;

export const Heading = styled.h1`
  font-size: 27px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: -0.025em;
  margin: 0 0 7px;
`;

export const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.mutedForeground};
  line-height: 1.5;
  margin: 0 0 30px;
`;

/** Stacked email + password fields. */
export const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

/** Non-field error banner (e.g. an unexpected failure). */
export const FormBanner = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: 14px;
  padding: 10px 12px;
  border-radius: 9px;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.destructive};
  background: color-mix(
    in oklab,
    ${({ theme }) => theme.colors.destructive} 10%,
    transparent
  );
  border: 1px solid
    color-mix(
      in oklab,
      ${({ theme }) => theme.colors.destructive} 30%,
      transparent
    );

  svg {
    flex: none;
  }
`;

/** Submit button needs a touch more presence than the default lg button. */
export const Submit = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

export const Disclaimer = styled.p`
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.mutedForeground};
  text-align: center;
  margin: 18px 0 0;
`;
