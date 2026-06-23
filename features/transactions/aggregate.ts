import type { Transaction } from "./types";

export interface TypeTotals {
  income: number;
  expenses: number;
  balance: number;
}

export function sumByType(rows: Transaction[]): TypeTotals {
  let income = 0;
  let expenses = 0;
  for (const row of rows) {
    if (row.type === "deposit") income += row.amount;
    else expenses += row.amount;
  }
  return { income, expenses, balance: income - expenses };
}

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function monthLabel(year: number, monthIndex: number): string {
  return `${MONTH_LABELS[monthIndex]} ${String(year).slice(2)}`;
}

export interface MonthlyBucket {
  key: string;
  label: string;
  income: number;
  expense: number;
}

export function aggregateByMonth(rows: Transaction[]): MonthlyBucket[] {
  const buckets = new Map<string, MonthlyBucket>();

  for (const row of rows) {
    const date = new Date(row.date);
    const year = date.getUTCFullYear();
    const monthIndex = date.getUTCMonth();
    const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        key,
        label: monthLabel(year, monthIndex),
        income: 0,
        expense: 0,
      };
      buckets.set(key, bucket);
    }

    if (row.type === "deposit") bucket.income += row.amount;
    else bucket.expense += row.amount;
  }

  return [...buckets.values()].sort((a, b) => a.key.localeCompare(b.key));
}

export interface BalancePoint {
  key: string;
  label: string;
  balance: number;
}

export function computeBalanceTrend(monthly: MonthlyBucket[]): BalancePoint[] {
  let running = 0;
  return monthly.map((bucket) => {
    running += bucket.income - bucket.expense;
    return { key: bucket.key, label: bucket.label, balance: running };
  });
}

export interface PendingSummary {
  count: number;
  amount: number;
}

export const PENDING_WINDOW_DAYS = 7;

const DAY_MS = 24 * 60 * 60 * 1000;

export function computePending(
  rows: Transaction[],
  windowDays = PENDING_WINDOW_DAYS,
): PendingSummary {
  if (rows.length === 0) return { count: 0, amount: 0 };

  let latest = -Infinity;
  for (const row of rows) if (row.date > latest) latest = row.date;
  const cutoff = latest - windowDays * DAY_MS;

  let count = 0;
  let amount = 0;
  for (const row of rows) {
    if (row.date >= cutoff) {
      count += 1;
      amount += row.amount;
    }
  }
  return { count, amount };
}

export type TrendDirection = "up" | "down" | "flat";

export interface TrendDelta {
  ratio: number | null;
  direction: TrendDirection;
}

const FLAT_EPSILON = 1e-4;

export function percentChange(current: number, prior: number): TrendDelta {
  if (prior === 0) {
    if (current === 0) return { ratio: null, direction: "flat" };
    return { ratio: null, direction: current > 0 ? "up" : "down" };
  }
  const ratio = (current - prior) / prior;
  const direction =
    ratio > FLAT_EPSILON ? "up" : ratio < -FLAT_EPSILON ? "down" : "flat";
  return { ratio, direction };
}

export function splitByMidpoint(rows: Transaction[]): {
  prior: Transaction[];
  current: Transaction[];
} {
  if (rows.length === 0) return { prior: [], current: [] };

  let min = Infinity;
  let max = -Infinity;
  for (const row of rows) {
    if (row.date < min) min = row.date;
    if (row.date > max) max = row.date;
  }
  const midpoint = min + (max - min) / 2;

  const prior: Transaction[] = [];
  const current: Transaction[] = [];
  for (const row of rows) {
    if (row.date < midpoint) prior.push(row);
    else current.push(row);
  }
  return { prior, current };
}

export interface DashboardMetrics {
  totals: TypeTotals;
  pending: PendingSummary;
  incomeDelta: TrendDelta;
  expensesDelta: TrendDelta;
  balanceDelta: TrendDelta;
}

export function computeMetrics(rows: Transaction[]): DashboardMetrics {
  const totals = sumByType(rows);
  const pending = computePending(rows);

  const { prior, current } = splitByMidpoint(rows);
  const priorTotals = sumByType(prior);
  const currentTotals = sumByType(current);

  return {
    totals,
    pending,
    incomeDelta: percentChange(currentTotals.income, priorTotals.income),
    expensesDelta: percentChange(currentTotals.expenses, priorTotals.expenses),
    balanceDelta: percentChange(currentTotals.balance, priorTotals.balance),
  };
}
