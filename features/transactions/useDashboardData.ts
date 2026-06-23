"use client";

import { useMemo } from "react";

import {
  aggregateByMonth,
  computeBalanceTrend,
  computeMetrics,
} from "./aggregate";
import type {
  BalancePoint,
  DashboardMetrics,
  MonthlyBucket,
} from "./aggregate";
import { EMPTY_FILTERS, applyFilters } from "./filter";
import type { Transaction, TransactionFilters } from "./types";

export interface DashboardData {
  /** The shared filtered rows — the single source every widget derives from. */
  filteredRows: Transaction[];
  /** Summary-card figures (totals, pending, period deltas). */
  metrics: DashboardMetrics;
  /** Monthly income/expense buckets for the stacked bar chart. */
  monthly: MonthlyBucket[];
  /** Cumulative net balance per month for the trend chart. */
  balanceTrend: BalancePoint[];
}

/**
 * The dashboard's single derivation pipeline:
 *
 *   source ──applyFilters──▶ filteredRows ──▶ { metrics, monthly, balanceTrend }
 *
 * Filtering happens once, here, and every widget (cards, charts, table) reads
 * the same `filteredRows`. This is the seam the future global filters plug into
 * — pass real `filters` and all four outputs recompute together, so the three
 * sections can never drift out of sync or parse the 50k rows independently.
 *
 * Each stage is memoized on its own input, so changing filters reruns the
 * aggregations once while unrelated renders reuse the cached results.
 */
export function useDashboardData(
  source: Transaction[],
  filters: TransactionFilters = EMPTY_FILTERS,
): DashboardData {
  const filteredRows = useMemo(
    () => applyFilters(source, filters),
    [source, filters],
  );

  const metrics = useMemo(() => computeMetrics(filteredRows), [filteredRows]);
  const monthly = useMemo(() => aggregateByMonth(filteredRows), [filteredRows]);
  const balanceTrend = useMemo(() => computeBalanceTrend(monthly), [monthly]);

  return { filteredRows, metrics, monthly, balanceTrend };
}
