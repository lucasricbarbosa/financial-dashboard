"use client";

import { useSyncExternalStore } from "react";

import { Logo, ThemeToggle } from "@/components";
import { LogoutButton } from "@/components/auth";
import { parseSessionToken, readSessionToken } from "@/features/auth";
import type { Transaction } from "@/features/transactions";

import { TransactionsTable } from "../TransactionsTable";
import {
  Actions,
  Brand,
  BrandName,
  Content,
  Eyebrow,
  Header,
  Lead,
  Main,
  PageHeading,
  Title,
} from "./styles";

/** The cookie doesn't change while on this page, so there's nothing to subscribe to. */
const noopSubscribe = () => () => {};

export interface DashboardHomeProps {
  /** Parsed dataset, loaded server-side and handed to the client table. */
  transactions: Transaction[];
}

/**
 * Protected dashboard home. Renders the app chrome (brand, theme toggle,
 * logout) and — for this milestone — the transactions table. Summary cards,
 * charts, the global filter bar, and the sidebar land in later milestones.
 *
 * The greeting reads the email back from the session cookie via
 * `useSyncExternalStore`, which returns `null` for the server snapshot so the
 * markup stays stable (no hydration mismatch) without a setState-in-effect.
 */
export function DashboardHome({ transactions }: DashboardHomeProps) {
  const token = useSyncExternalStore(
    noopSubscribe,
    () => readSessionToken(),
    () => null,
  );
  const email = token ? (parseSessionToken(token)?.email ?? null) : null;

  return (
    <Main>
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

      <Content>
        <PageHeading>
          <Eyebrow>Dashboard</Eyebrow>
          <Title>{email ? `Welcome back, ${email}` : "Transactions"}</Title>
          <Lead>
            Browse all financial activity below. Global filters, summary cards,
            and charts arrive in the next milestones.
          </Lead>
        </PageHeading>

        <TransactionsTable transactions={transactions} />
      </Content>
    </Main>
  );
}
