import type { RawTransaction, Transaction, TransactionType } from "./types";

/**
 * `"5565"` (cents, string) → `55.65` (number). Parse before any math or
 * display — never sum the raw strings.
 */
export function parseAmount(cents: string): number {
  return Number(cents) / 100;
}

/** Narrows the raw string to our union; anything not "deposit" is a withdraw. */
function parseType(value: string): TransactionType {
  return value === "deposit" ? "deposit" : "withdraw";
}

/**
 * Parses one raw row into a render-ready `Transaction`. The array index becomes
 * the row's stable id (the dataset has no id field of its own).
 */
export function parseTransaction(
  raw: RawTransaction,
  index: number,
): Transaction {
  return {
    id: index,
    date: raw.date,
    amount: parseAmount(raw.amount),
    type: parseType(raw.transaction_type),
    account: raw.account,
    industry: raw.industry,
    state: raw.state,
  };
}

/** Parses the whole dataset once. */
export function parseTransactions(raw: RawTransaction[]): Transaction[] {
  return raw.map(parseTransaction);
}
