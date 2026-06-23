import type { Transaction } from "./types";

/**
 * The distinct values available for each categorical filter dimension, derived
 * straight from the dataset (never hardcoded). Each list is de-duplicated and
 * sorted so the dropdowns render in a predictable, scannable order.
 */
export interface FilterOptions {
  /** ~103 distinct accounts — the searchable dropdown. */
  accounts: string[];
  /** 10 distinct industries. */
  industries: string[];
  /** 26 distinct US-style state codes. */
  states: string[];
}

/** A stable empty result so callers can rely on a constant reference. */
const EMPTY_OPTIONS: FilterOptions = {
  accounts: [],
  industries: [],
  states: [],
};

/**
 * Collects the distinct, alphabetically sorted values for the three
 * categorical filter dimensions in a single pass over the rows.
 *
 * Done once at the data edge (memoized by the caller) rather than per render —
 * the option sets only depend on the full dataset, not on the active filters,
 * so they never need to recompute as the user filters.
 */
export function deriveFilterOptions(rows: Transaction[]): FilterOptions {
  if (rows.length === 0) return EMPTY_OPTIONS;

  const accounts = new Set<string>();
  const industries = new Set<string>();
  const states = new Set<string>();

  for (const row of rows) {
    accounts.add(row.account);
    industries.add(row.industry);
    states.add(row.state);
  }

  const sorted = (set: Set<string>) =>
    Array.from(set).sort((a, b) => a.localeCompare(b));

  return {
    accounts: sorted(accounts),
    industries: sorted(industries),
    states: sorted(states),
  };
}
