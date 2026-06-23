import styled from "styled-components";

export const Screen = styled.div`
  min-height: 100dvh;
  display: flex;
  align-items: stretch;
`;

export const FormPane = styled.div`
  flex: 1 1 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg};
`;
