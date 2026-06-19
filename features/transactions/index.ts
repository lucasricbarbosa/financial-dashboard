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
  formatSignedAmount,
  formatTransactionDate,
  formatTransactionType,
} from "./format";
export { EMPTY_FILTERS, isEmptyFilters, applyFilters } from "./filter";
export {
  DEFAULT_PAGE_SIZE,
  useTransactionsTable,
} from "./useTransactionsTable";
export type {
  UseTransactionsTableOptions,
  TransactionsTableModel,
} from "./useTransactionsTable";
