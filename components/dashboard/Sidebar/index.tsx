"use client";

import { usePathname } from "next/navigation";

import { Home, LogOut } from "lucide-react";

import { Logo } from "@/components";
import { useLogout } from "@/features/auth";

import {
  Aside,
  Brand,
  BrandName,
  Footer,
  Label,
  LogoutAction,
  Nav,
  NavLink,
  Scrim,
} from "./styles";
import type { SidebarProps } from "./types";

/** Single nav destination. Per the brief the dashboard sidebar exposes Home. */
const NAV_ITEMS = [{ href: "/", label: "Home", icon: Home }] as const;

/**
 * The dashboard's exclusive sidebar (rendered only inside `DashboardLayout`,
 * never on login or other routes). It holds the brand, the Home link, and a
 * Logout action that clears the session and redirects via the shared
 * `useLogout` flow.
 *
 * Responsiveness lives in `styles.ts`: a sticky icon-rail on desktop (collapses
 * to icons via `collapsed`) and a slide-over drawer on mobile (`mobileOpen` +
 * a scrim). Following a link or signing out also closes the drawer.
 */
export function Sidebar({ collapsed, mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const logout = useLogout();

  function handleLogout() {
    onClose();
    logout();
  }

  return (
    <>
      {mobileOpen && <Scrim onClick={onClose} aria-hidden />}

      <Aside
        $collapsed={collapsed}
        $open={mobileOpen}
        aria-label="Dashboard navigation"
      >
        <Brand>
          <Logo size={30} aria-hidden />
          <BrandName $collapsed={collapsed}>BIX Financial</BrandName>
        </Brand>

        <Nav>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <NavLink
                key={href}
                href={href}
                $active={active}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                title={collapsed ? label : undefined}
              >
                <Icon size={19} aria-hidden />
                <Label $collapsed={collapsed}>{label}</Label>
              </NavLink>
            );
          })}
        </Nav>

        <Footer>
          <LogoutAction
            type="button"
            onClick={handleLogout}
            title={collapsed ? "Logout" : undefined}
          >
            <LogOut size={19} aria-hidden />
            <Label $collapsed={collapsed}>Logout</Label>
          </LogoutAction>
        </Footer>
      </Aside>
    </>
  );
}
