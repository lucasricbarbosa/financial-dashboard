import type { Transaction, TransactionType } from "@/features/transactions";

export interface TransactionsTableProps {
  transactions: Transaction[];
  pageSize?: number;
}

export interface StyledByTypeProps {
  $type: TransactionType;
}

export interface StyledAlignProps {
  $align?: "left" | "right";
}
