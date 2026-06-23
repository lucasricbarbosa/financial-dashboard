import type { TransactionType } from "./types";

/**
 * Display formatters for transactions. `Intl.*` instances are created once at
 * module scope (they're relatively expensive to construct) and reused.
 */

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Compact currency for tight spots like chart axes — `1780156` → `"R$ 1,8 mi"`. */
const compactCurrencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  notation: "compact",
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 1,
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
});

/** `55.65` → `"R$ 55,65"`. Always non-negative; the sign is conveyed separately. */
export function formatCurrencyBRL(amount: number): string {
  return currencyFormatter.format(Math.abs(amount));
}

/**
 * Signed amount for the table — deposits read `"+R$ 55,65"`, withdraws
 * `"−R$ 55,65"` (true minus sign, U+2212). Colour is applied at the cell.
 */
export function formatSignedAmount(
  amount: number,
  type: TransactionType,
): string {
  const sign = type === "deposit" ? "+" : "−";
  return `${sign}${formatCurrencyBRL(amount)}`;
}

/** `55.65` → `"R$ 55,65"` for tight spots (chart axes), compacted past 1k. */
export function formatCompactCurrencyBRL(amount: number): string {
  return compactCurrencyFormatter.format(amount);
}

/**
 * A signed percentage for the card deltas — `0.124` → `"+12,4%"`, `-0.08` →
 * `"−8%"` (true minus sign). `null` (an undefined change, e.g. growth from a
 * zero baseline) renders as an em dash.
 */
export function formatPercentDelta(ratio: number | null): string {
  if (ratio === null) return "—";
  const formatted = percentFormatter.format(Math.abs(ratio));
  if (ratio > 0) return `+${formatted}`;
  if (ratio < 0) return `−${formatted}`;
  return formatted;
}

/** Epoch ms → `"Apr 28, 2023"`. */
export function formatTransactionDate(epochMs: number): string {
  return dateFormatter.format(new Date(epochMs));
}

/** Human label for a transaction type, e.g. `"Deposit"`. */
export function formatTransactionType(type: TransactionType): string {
  return type === "deposit" ? "Deposit" : "Withdraw";
}
