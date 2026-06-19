import type { Transaction, TransactionType } from "@/features/transactions";

export interface TransactionsTableProps {
  /** Full, parsed dataset — the raw source stage the table derives from. */
  transactions: Transaction[];
  /** Rows per page. Defaults to the feature's `DEFAULT_PAGE_SIZE`. */
  pageSize?: number;
}

/** Transient prop: drives the credit/debit colour of the type badge + amount. */
export interface StyledByTypeProps {
  $type: TransactionType;
}

/** Transient prop: aligns a header/cell to the right (e.g. the amount column). */
export interface StyledAlignProps {
  $align?: "left" | "right";
}
