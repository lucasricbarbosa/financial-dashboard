import styled from "styled-components";

/** Vertical stack: label, control, error message. */
export const FieldRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
`;

export const Label = styled.label`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.foreground};
`;

/**
 * Inline field error. `role="alert"` (set on the element) makes screen readers
 * announce it the moment it appears after a failed submit.
 */
export const FormError = styled.p`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.destructive};
`;
