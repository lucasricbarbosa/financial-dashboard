import type { Transaction, TransactionFilters } from "./types";

/**
 * A neutral filter selection — matches every row. The default until the global
 * filter UI lands; a stable reference so it can be used as a memo dependency
 * without retriggering work.
 */
export const EMPTY_FILTERS: TransactionFilters = {
  dateFrom: null,
  dateTo: null,
  accounts: [],
  industries: [],
  states: [],
};

/** True when no dimension is constrained (the match-all fast path). */
export function isEmptyFilters(filters: TransactionFilters): boolean {
  return (
    filters.dateFrom === null &&
    filters.dateTo === null &&
    filters.accounts.length === 0 &&
    filters.industries.length === 0 &&
    filters.states.length === 0
  );
}

/**
 * Pure filtering stage: source rows → rows matching the active filters.
 *
 * This is the single seam where the future global filters plug in. The table
 * and pagination consume whatever this returns, so wiring real filters later is
 * a change *here*, not a refactor of the table. With no filters active it
 * returns the source array unchanged (no allocation, no copy).
 */
export function applyFilters(
  rows: Transaction[],
  filters: TransactionFilters,
): Transaction[] {
  if (isEmptyFilters(filters)) return rows;

  const { dateFrom, dateTo } = filters;
  // Sets give O(1) membership for the multi-select dimensions.
  const accountSet = filters.accounts.length ? new Set(filters.accounts) : null;
  const industrySet = filters.industries.length
    ? new Set(filters.industries)
    : null;
  const stateSet = filters.states.length ? new Set(filters.states) : null;

  return rows.filter((row) => {
    if (dateFrom !== null && row.date < dateFrom) return false;
    if (dateTo !== null && row.date > dateTo) return false;
    if (accountSet && !accountSet.has(row.account)) return false;
    if (industrySet && !industrySet.has(row.industry)) return false;
    if (stateSet && !stateSet.has(row.state)) return false;
    return true;
  });
}
