export type TransactionType = "deposit" | "withdraw";

export interface RawTransaction {
  date: number;
  amount: string;
  transaction_type: string;
  currency: string;
  account: string;
  industry: string;
  state: string;
}

export interface Transaction {
  id: number;
  date: number;
  amount: number;
  type: TransactionType;
  account: string;
  industry: string;
  state: string;
}

export interface TransactionFilters {
  dateFrom: number | null;
  dateTo: number | null;
  accounts: string[];
  industries: string[];
  states: string[];
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}
