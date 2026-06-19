/**
 * Domain types for the transactions dataset (`data/transactions.json`).
 *
 * Two shapes matter: `RawTransaction` mirrors the file exactly (strings, epoch
 * ms — never mutated), and `Transaction` is the parsed, render-ready row used
 * everywhere in the UI. Parsing happens once, at the data-source edge.
 */

/** `transaction_type` values present in the dataset. */
export type TransactionType = "deposit" | "withdraw";

/** A single row exactly as stored in `data/transactions.json` (untouched). */
export interface RawTransaction {
  /** Transaction date, epoch milliseconds. */
  date: number;
  /** Value in cents, no decimal separator — `"5565"` means 55.65. */
  amount: string;
  transaction_type: string;
  currency: string;
  /** Company that is the source/destination of the transaction. */
  account: string;
  industry: string;
  /** US-style 2-letter state code. */
  state: string;
}

/** A parsed, render-ready transaction. Numbers are real numbers. */
export interface Transaction {
  /** Stable id (row index in the source file) — used as the React key. */
  id: number;
  /** Date as epoch ms. Build a `Date` at the display edge with `new Date(date)`. */
  date: number;
  /** Value in major currency units (BRL), already divided by 100. */
  amount: number;
  type: TransactionType;
  account: string;
  industry: string;
  state: string;
}

/**
 * Global filter selection. Defined now so the table is architected around it,
 * even though the filter UI ships in a later phase. An empty array means "no
 * constraint on this dimension"; `null` is an open-ended date bound.
 */
export interface TransactionFilters {
  /** Inclusive lower date bound, epoch ms. `null` = open-ended. */
  dateFrom: number | null;
  /** Inclusive upper date bound, epoch ms. `null` = open-ended. */
  dateTo: number | null;
  accounts: string[];
  industries: string[];
  states: string[];
}

/**
 * Pagination state — a plain object so it can later be lifted to a shared
 * store, the URL, or context without reshaping the table.
 */
export interface PaginationState {
  /** Zero-based page index. */
  pageIndex: number;
  pageSize: number;
}
