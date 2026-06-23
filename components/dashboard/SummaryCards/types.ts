import type { DashboardMetrics } from "@/features/transactions";

/** Domain accent for a card's icon badge. */
export type CardAccent = "income" | "expense" | "pending" | "balance";

/** Semantic colour for a delta: good (success), bad (danger), or neutral. */
export type DeltaTone = "good" | "bad" | "neutral";

export interface SummaryCardsProps {
  /** Derived figures for the four cards (totals, pending, period deltas). */
  metrics: DashboardMetrics;
}
