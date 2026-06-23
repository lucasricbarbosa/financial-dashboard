import styled from "styled-components";

export const Shell = styled.div`
  display: flex;
  min-height: 100dvh;
  background: ${({ theme }) => theme.colors.background};
`;

export const Main = styled.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const Topbar = styled.header`
  height: 64px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: 0 ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.card};
  position: sticky;
  top: 0;
  z-index: 30;
`;

export const TopbarSide = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
`;

export const PageTitle = styled.h1`
  font-size: 18px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.tight};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const IconButton = styled.button`
  width: 38px;
  height: 38px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.foreground};
  transition:
    background-color 0.12s ease,
    color 0.12s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.muted};
  }
`;

export const MenuButton = styled(IconButton)`
  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const CollapseButton = styled(IconButton)`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: flex;
  }
`;

export const UserChip = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 4px 4px 4px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  max-width: 220px;
`;

export const UserMeta = styled.div`
  text-align: right;
  line-height: 1.2;
  min-width: 0;
  display: none;

  ${({ theme }) => theme.media.sm} {
    display: block;
  }
`;

export const UserName = styled.div`
  font-size: 12.5px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const UserRole = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const Avatar = styled.div`
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.secondaryForeground};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
`;

export const Content = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.lg};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;
