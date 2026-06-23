"use client";

import {
  ArrowDown,
  ArrowUp,
  Clock,
  Minus,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { formatCurrencyBRL, formatPercentDelta } from "@/features/transactions";
import type { TrendDelta, TrendDirection } from "@/features/transactions";

import {
  CardLabel,
  CardShell,
  Delta,
  Footnote,
  Grid,
  Head,
  IconBadge,
  Value,
} from "./styles";
import type { CardAccent, DeltaTone, SummaryCardsProps } from "./types";

const ARROW: Record<TrendDirection, LucideIcon> = {
  up: ArrowUp,
  down: ArrowDown,
  flat: Minus,
};

/**
 * Resolves a delta's colour. For income/balance an increase is good; for
 * expenses the polarity flips (rising spend reads as a negative). A flat change
 * is always neutral.
 */
function deltaTone(direction: TrendDirection, upIsGood: boolean): DeltaTone {
  if (direction === "flat") return "neutral";
  const isGood = direction === "up" ? upIsGood : !upIsGood;
  return isGood ? "good" : "bad";
}

interface DeltaConfig {
  delta: TrendDelta;
  /** Whether an upward move is the "good" direction (false for expenses). */
  upIsGood: boolean;
  /** Trailing caption, e.g. "vs prior period". */
  caption: string;
}

interface SummaryCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent: CardAccent;
  /** Period-over-period delta line (income/expenses/balance). */
  trend?: DeltaConfig;
  /** Plain footnote instead of a delta (pending). */
  footnote?: string;
}

function SummaryCard({
  label,
  value,
  icon: Icon,
  accent,
  trend,
  footnote,
}: SummaryCardProps) {
  return (
    <CardShell>
      <Head>
        <CardLabel>{label}</CardLabel>
        <IconBadge $accent={accent}>
          <Icon size={17} aria-hidden />
        </IconBadge>
      </Head>

      <Value>{value}</Value>

      {trend && (
        <Footnote>
          {(() => {
            const tone = deltaTone(trend.delta.direction, trend.upIsGood);
            const ArrowIcon = ARROW[trend.delta.direction];
            return (
              <Delta $tone={tone}>
                <ArrowIcon size={13} aria-hidden />
                {formatPercentDelta(trend.delta.ratio)}
              </Delta>
            );
          })()}
          <span>{trend.caption}</span>
        </Footnote>
      )}

      {footnote && <Footnote>{footnote}</Footnote>}
    </CardShell>
  );
}

/**
 * The top-row KPIs: Total Income, Total Expenses, Pending, and Total Balance.
 * Figures arrive pre-aggregated in `metrics` (the shared derived data), so this
 * component only formats and lays them out — no parsing or summing here.
 */
export function SummaryCards({ metrics }: SummaryCardsProps) {
  const { totals, pending, incomeDelta, expensesDelta, balanceDelta } = metrics;

  return (
    <Grid aria-label="Summary">
      <SummaryCard
        label="Total Income"
        value={formatCurrencyBRL(totals.income)}
        icon={TrendingUp}
        accent="income"
        trend={{
          delta: incomeDelta,
          upIsGood: true,
          caption: "vs prior period",
        }}
      />
      <SummaryCard
        label="Total Expenses"
        value={formatCurrencyBRL(totals.expenses)}
        icon={TrendingDown}
        accent="expense"
        trend={{
          delta: expensesDelta,
          upIsGood: false,
          caption: "vs prior period",
        }}
      />
      <SummaryCard
        label="Pending"
        value={pending.count.toLocaleString("en-US")}
        icon={Clock}
        accent="pending"
        footnote={`${formatCurrencyBRL(pending.amount)} awaiting settlement`}
      />
      <SummaryCard
        label="Total Balance"
        value={formatCurrencyBRL(totals.balance)}
        icon={Wallet}
        accent="balance"
        trend={{
          delta: balanceDelta,
          upIsGood: true,
          caption: "net change",
        }}
      />
    </Grid>
  );
}
