import Link from "next/link";

import styled, { css } from "styled-components";

/**
 * Dashboard-only sidebar. Two responsive modes, driven by two transient props:
 *
 *  - `$open`  — mobile drawer visibility. Below `lg` the aside is fixed and
 *    slides in/out from the left over a scrim.
 *  - `$collapsed` — desktop icon-rail. At `lg`+ the aside is sticky and in-flow;
 *    collapsing narrows it to an icon rail and hides the text labels (via CSS,
 *    so there's no responsive JS and SSR stays stable).
 */
export const Aside = styled.aside<{ $collapsed: boolean; $open: boolean }>`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 50;
  width: 256px;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.sidebar};
  border-right: 1px solid ${({ theme }) => theme.colors.sidebarBorder};
  color: ${({ theme }) => theme.colors.sidebarForeground};
  transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
  transition:
    transform 0.25s ease,
    width 0.2s ease;

  ${({ theme }) => theme.media.lg} {
    position: sticky;
    height: 100dvh;
    transform: none;
    width: ${({ $collapsed }) => ($collapsed ? "64px" : "248px")};
  }
`;

/** Backdrop scrim behind the mobile drawer; absent on desktop. */
export const Scrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background: ${({ theme }) => theme.colors.overlay};

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  height: 64px;
  flex: none;
  padding: 0 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.sidebarBorder};
  overflow: hidden;
`;

export const BrandName = styled.span<{ $collapsed: boolean }>`
  font-size: 16.5px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.tight};
  white-space: nowrap;

  ${({ theme }) => theme.media.lg} {
    display: ${({ $collapsed }) => ($collapsed ? "none" : "inline")};
  }
`;

export const Nav = styled.nav`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing.md} 12px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const Footer = styled.div`
  padding: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.sidebarBorder};
`;

/** Shared layout for a nav row, whether it's a link or the logout button. */
const itemBase = css`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  padding: 0 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.mutedForeground};
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.12s ease,
    color 0.12s ease;

  & > svg {
    flex: none;
  }
`;

export const NavLink = styled(Link)<{ $active: boolean }>`
  ${itemBase};

  ${({ $active, theme }) =>
    $active &&
    css`
      background: ${theme.colors.sidebarAccent};
      color: ${theme.colors.sidebarForeground};
    `}

  /* Active indicator bar on the left edge. */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 9px;
    bottom: 9px;
    width: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.colors.sidebarPrimary};
    opacity: ${({ $active }) => ($active ? 1 : 0)};
  }

  &:hover {
    background: ${({ theme }) => theme.colors.sidebarAccent};
    color: ${({ theme }) => theme.colors.sidebarForeground};
  }
`;

export const LogoutAction = styled.button`
  ${itemBase};
  width: 100%;
  border: none;
  background: none;
  text-align: left;

  &:hover {
    color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) =>
      `color-mix(in oklab, ${theme.colors.danger} 12%, transparent)`};
  }
`;

/** Label text — hidden on the desktop icon rail, always shown in the drawer. */
export const Label = styled.span<{ $collapsed: boolean }>`
  ${({ theme }) => theme.media.lg} {
    display: ${({ $collapsed }) => ($collapsed ? "none" : "inline")};
  }
`;
