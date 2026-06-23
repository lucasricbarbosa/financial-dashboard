"use client";

import { useState, useSyncExternalStore } from "react";

import { Menu, PanelLeft } from "lucide-react";

import { ThemeToggle } from "@/components";
import { parseSessionToken, readSessionToken } from "@/features/auth";

import { Sidebar } from "../Sidebar";
import {
  Avatar,
  CollapseButton,
  Content,
  Main,
  MenuButton,
  PageTitle,
  Shell,
  Topbar,
  TopbarSide,
  UserChip,
  UserMeta,
  UserName,
  UserRole,
} from "./styles";

/** The cookie doesn't change while on this page, so there's nothing to subscribe to. */
const noopSubscribe = () => () => {};

/** Initials for the avatar — first two letters of the email's local part. */
function initialsFromEmail(email: string): string {
  return email.slice(0, 2).toUpperCase();
}

export interface DashboardLayoutProps {
  /** Title shown in the top bar. */
  title?: string;
  children: React.ReactNode;
}

/**
 * The dashboard chrome: the exclusive `Sidebar` plus a sticky top bar, wrapping
 * the page content. It owns the sidebar's responsive state — a desktop
 * collapse toggle (`collapsed`) and a mobile drawer toggle (`mobileOpen`) — and
 * resolves the signed-in user from the session cookie for the header chip.
 *
 * Reading the cookie through `useSyncExternalStore` returns `null` for the
 * server snapshot, so the markup is stable across hydration (no mismatch, no
 * setState-in-effect).
 */
export function DashboardLayout({
  title = "Overview",
  children,
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const token = useSyncExternalStore(
    noopSubscribe,
    () => readSessionToken(),
    () => null,
  );
  const email = token ? (parseSessionToken(token)?.email ?? null) : null;

  return (
    <Shell>
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Main>
        <Topbar>
          <TopbarSide>
            <MenuButton
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} aria-hidden />
            </MenuButton>
            <CollapseButton
              type="button"
              onClick={() => setCollapsed((value) => !value)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-pressed={collapsed}
            >
              <PanelLeft size={18} aria-hidden />
            </CollapseButton>
            <PageTitle>{title}</PageTitle>
          </TopbarSide>

          <TopbarSide>
            <ThemeToggle />
            {email && (
              <UserChip title={email}>
                <UserMeta>
                  <UserName>{email}</UserName>
                  <UserRole>Signed in</UserRole>
                </UserMeta>
                <Avatar aria-hidden>{initialsFromEmail(email)}</Avatar>
              </UserChip>
            )}
          </TopbarSide>
        </Topbar>

        <Content>{children}</Content>
      </Main>
    </Shell>
  );
}
