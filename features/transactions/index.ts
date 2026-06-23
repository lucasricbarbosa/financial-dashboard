/**
 * Client-safe public surface of the transactions domain.
 *
 * The server-only data loader (`./data`) is deliberately NOT re-exported here —
 * import it directly from a server component so its `fs` access never reaches
 * the client bundle.
 */
export type {
  RawTransaction,
  Transaction,
  TransactionType,
  TransactionFilters,
  PaginationState,
} from "./types";
export { parseAmount, parseTransaction, parseTransactions } from "./parse";
export {
  formatCurrencyBRL,
  formatCompactCurrencyBRL,
  formatPercentDelta,
  formatSignedAmount,
  formatTransactionDate,
  formatTransactionType,
} from "./format";
export { EMPTY_FILTERS, isEmptyFilters, applyFilters } from "./filter";
export {
  sumByType,
  aggregateByMonth,
  computeBalanceTrend,
  computePending,
  computeMetrics,
  percentChange,
  splitByMidpoint,
  PENDING_WINDOW_DAYS,
} from "./aggregate";
export type {
  TypeTotals,
  MonthlyBucket,
  BalancePoint,
  PendingSummary,
  TrendDelta,
  TrendDirection,
  DashboardMetrics,
} from "./aggregate";
export { useDashboardData } from "./useDashboardData";
export type { DashboardData } from "./useDashboardData";
export { deriveFilterOptions } from "./options";
export type { FilterOptions } from "./options";
export {
  toDateInputValue,
  fromDateInputStart,
  fromDateInputEnd,
  startOfDay,
  endOfDay,
  deriveDateBounds,
} from "./dateRange";
export type { DateBounds } from "./dateRange";
export {
  FILTERS_STORAGE_KEY,
  serializeFilters,
  deserializeFilters,
  setDateRange,
  toggleFilterValue,
  removeFilterValue,
  clearAllFilters,
} from "./filtersStore";
export { useFilters, countActiveFilters } from "./useFilters";
export type { FiltersController } from "./useFilters";
export {
  DEFAULT_PAGE_SIZE,
  useTransactionsTable,
} from "./useTransactionsTable";
export type {
  UseTransactionsTableOptions,
  TransactionsTableModel,
} from "./useTransactionsTable";
