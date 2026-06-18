import styled from "styled-components";

/** Full-height split-screen shell: form on the left, brand panel on the right. */
export const Screen = styled.div`
  min-height: 100dvh;
  display: flex;
  align-items: stretch;
`;

/** Left pane — centers the form, full width until the brand panel appears. */
export const FormPane = styled.div`
  flex: 1 1 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg};
`;
