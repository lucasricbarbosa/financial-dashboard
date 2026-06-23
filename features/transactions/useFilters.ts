"use client";

import { useSyncExternalStore } from "react";

import {
  clearAllFilters,
  getFiltersSnapshot,
  getServerFiltersSnapshot,
  removeFilterValue,
  setDateRange,
  subscribe,
  toggleFilterValue,
} from "./filtersStore";
import type { TransactionFilters } from "./types";

/**
 * Number of distinct active constraints — each selected account/industry/state
 * counts once, and a set date range counts as one. Drives the "Clear (N)" badge
 * and the "any filters active?" checks in the filter bar.
 */
export function countActiveFilters(filters: TransactionFilters): number {
  const dateActive = filters.dateFrom !== null || filters.dateTo !== null;
  return (
    filters.accounts.length +
    filters.industries.length +
    filters.states.length +
    (dateActive ? 1 : 0)
  );
}

export interface FiltersController {
  /** The live filter selection (the single source of truth). */
  filters: TransactionFilters;
  /** Count of active constraints — `0` means nothing is filtered. */
  activeCount: number;
  setDateRange: (dateFrom: number | null, dateTo: number | null) => void;
  toggleFilterValue: (
    dimension: "accounts" | "industries" | "states",
    value: string,
  ) => void;
  removeFilterValue: (
    dimension: "accounts" | "industries" | "states",
    value: string,
  ) => void;
  clearAllFilters: () => void;
}

/**
 * Subscribe to the global filter store. Every consumer (filter bar, cards,
 * charts, table) reads through this hook, so they always see one consistent
 * selection and re-render together when it changes.
 *
 * Uses `useSyncExternalStore` so the server renders the neutral (unfiltered)
 * snapshot and the client reconciles to the persisted value on mount — the same
 * hydration-safe pattern `DashboardLayout` uses for the session cookie.
 */
export function useFilters(): FiltersController {
  const filters = useSyncExternalStore(
    subscribe,
    getFiltersSnapshot,
    getServerFiltersSnapshot,
  );

  return {
    filters,
    activeCount: countActiveFilters(filters),
    setDateRange,
    toggleFilterValue,
    removeFilterValue,
    clearAllFilters,
  };
}
