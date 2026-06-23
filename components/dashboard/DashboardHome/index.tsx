"use client";

import { useMemo } from "react";

import {
  deriveDateBounds,
  deriveFilterOptions,
  useDashboardData,
  useFilters,
} from "@/features/transactions";
import type { Transaction } from "@/features/transactions";

import { ChartsSection } from "../Charts";
import { DashboardLayout } from "../DashboardLayout";
import { FilterBar } from "../FilterBar";
import { SummaryCards } from "../SummaryCards";
import { TransactionsTable } from "../TransactionsTable";

export interface DashboardHomeProps {
  /** Parsed dataset, loaded server-side and handed to the client widgets. */
  transactions: Transaction[];
}

/**
 * Protected dashboard home. Reads the global filter selection (`useFilters`)
 * and runs the shared derivation pipeline once (`useDashboardData`), so the
 * summary cards, charts, and transactions table all describe the same filtered
 * slice of the data — change a filter and every widget recomputes together.
 *
 * The dropdown option lists are derived from the full dataset (not the filtered
 * rows), so they stay stable as the user filters; this only recomputes if the
 * dataset itself changes.
 */
export function DashboardHome({ transactions }: DashboardHomeProps) {
  const { filters } = useFilters();
  const options = useMemo(
    () => deriveFilterOptions(transactions),
    [transactions],
  );
  const dateBounds = useMemo(
    () => deriveDateBounds(transactions),
    [transactions],
  );

  const { filteredRows, metrics, monthly, balanceTrend } = useDashboardData(
    transactions,
    filters,
  );

  return (
    <DashboardLayout title="Overview">
      <FilterBar options={options} dateBounds={dateBounds} />
      <SummaryCards metrics={metrics} />
      <ChartsSection monthly={monthly} balanceTrend={balanceTrend} />
      <TransactionsTable transactions={filteredRows} />
    </DashboardLayout>
  );
}
