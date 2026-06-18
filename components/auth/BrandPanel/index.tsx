"use client";

import {
  Center,
  Eyebrow,
  Footnote,
  GlowBottom,
  GlowTop,
  Headline,
  Panel,
  StatCard,
  StatLabel,
  StatValue,
  Stats,
} from "./styles";

/**
 * Branded marketing panel shown on the right of the login screen (≥ lg).
 * Purely presentational — fixed copy and illustrative figures from the design.
 */
export function BrandPanel() {
  return (
    <Panel aria-hidden="true">
      <GlowTop />
      <GlowBottom />

      <Eyebrow>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 17l6-6 4 4 8-8" />
        </svg>
        <span>Financial Analytics</span>
      </Eyebrow>

      <Center>
        <Headline>
          Every transaction, balance, and trend — in one calm, clear view.
        </Headline>
        <Stats>
          <StatCard>
            <StatLabel>Total balance</StatLabel>
            <StatValue $accent>$1.24M</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>This quarter</StatLabel>
            <StatValue>+18.4%</StatValue>
          </StatCard>
        </Stats>
      </Center>

      <Footnote>Bank-grade encryption · SOC 2 Type II</Footnote>
    </Panel>
  );
}
