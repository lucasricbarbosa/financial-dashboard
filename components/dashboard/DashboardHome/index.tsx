"use client";

import { useSyncExternalStore } from "react";

import { Logo, ThemeToggle } from "@/components";
import { LogoutButton } from "@/components/auth";
import { parseSessionToken, readSessionToken } from "@/features/auth";

import {
  Actions,
  Brand,
  BrandName,
  Eyebrow,
  Header,
  Lead,
  Main,
  Page,
  Placeholder,
  Title,
} from "./styles";

/** The cookie doesn't change while on this page, so there's nothing to subscribe to. */
const noopSubscribe = () => () => {};

/**
 * Protected dashboard home. A polished placeholder for now — it proves the auth
 * round-trip (greets the signed-in user, offers Logout) while the real cards,
 * charts, filters, and sidebar are built in later tasks.
 *
 * The greeting reads the email back from the session cookie. `useSyncExternalStore`
 * reads it on the client while returning `null` for the server snapshot, so the
 * markup stays stable (no hydration mismatch) without a setState-in-effect.
 */
export function DashboardHome() {
  const token = useSyncExternalStore(
    noopSubscribe,
    () => readSessionToken(),
    () => null,
  );
  const email = token ? (parseSessionToken(token)?.email ?? null) : null;

  return (
    <Page>
      <Header>
        <Brand>
          <Logo size={30} aria-hidden />
          <BrandName>BIX Financial</BrandName>
        </Brand>
        <Actions>
          <ThemeToggle />
          <LogoutButton />
        </Actions>
      </Header>

      <Main>
        <Placeholder>
          <Eyebrow>Dashboard</Eyebrow>
          <Title>{email ? `Welcome back, ${email}` : "You're signed in"}</Title>
          <Lead>
            Authentication is wired up end to end. Summary cards, the stacked
            bar and line charts, global filters, and the sidebar land in the
            next milestones. Use Logout above to clear your session and return
            to the sign-in screen.
          </Lead>
        </Placeholder>
      </Main>
    </Page>
  );
}
