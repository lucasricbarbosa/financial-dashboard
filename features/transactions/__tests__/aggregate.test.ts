import {
  aggregateByMonth,
  computeBalanceTrend,
  computeMetrics,
  computePending,
  percentChange,
  splitByMidpoint,
  sumByType,
} from "../aggregate";
import { parseAmount } from "../parse";
import type { Transaction, TransactionType } from "../types";

/** Build a row with just the fields the aggregations read. */
function tx(
  date: number,
  amount: number,
  type: TransactionType,
  over: Partial<Transaction> = {},
): Transaction {
  return {
    id: 0,
    date,
    amount,
    type,
    account: "Acme",
    industry: "Tech",
    state: "CA",
    ...over,
  };
}

const JAN = Date.UTC(2023, 0, 15);
const FEB = Date.UTC(2023, 1, 15);
const MAR = Date.UTC(2023, 2, 15);

describe("parseAmount (cents string → BRL number)", () => {
  it("divides cents by 100", () => {
    expect(parseAmount("5565")).toBe(55.65);
    expect(parseAmount("100")).toBe(1);
    expect(parseAmount("0")).toBe(0);
  });
});

describe("sumByType", () => {
  it("sums income and expenses and nets the balance", () => {
    const rows = [
      tx(JAN, 100, "deposit"),
      tx(JAN, 40, "withdraw"),
      tx(FEB, 60, "deposit"),
      tx(FEB, 10, "withdraw"),
    ];
    expect(sumByType(rows)).toEqual({
      income: 160,
      expenses: 50,
      balance: 110,
    });
  });

  it("returns zeroes for an empty set", () => {
    expect(sumByType([])).toEqual({ income: 0, expenses: 0, balance: 0 });
  });
});

describe("aggregateByMonth", () => {
  it("buckets by calendar month in chronological order", () => {
    const rows = [
      tx(MAR, 5, "deposit"),
      tx(JAN, 100, "deposit"),
      tx(JAN, 30, "withdraw"),
      tx(FEB, 50, "withdraw"),
    ];
    const monthly = aggregateByMonth(rows);

    expect(monthly.map((b) => b.key)).toEqual([
      "2023-01",
      "2023-02",
      "2023-03",
    ]);
    expect(monthly[0]).toMatchObject({
      label: "Jan 23",
      income: 100,
      expense: 30,
    });
    expect(monthly[1]).toMatchObject({ income: 0, expense: 50 });
    expect(monthly[2]).toMatchObject({ income: 5, expense: 0 });
  });

  it("buckets by UTC month regardless of local timezone", () => {
    // 2023-02-01T00:00Z — belongs to February in UTC.
    const monthly = aggregateByMonth([tx(Date.UTC(2023, 1, 1), 10, "deposit")]);
    expect(monthly).toHaveLength(1);
    expect(monthly[0].key).toBe("2023-02");
  });
});

describe("computeBalanceTrend", () => {
  it("accumulates net balance across months", () => {
    const monthly = aggregateByMonth([
      tx(JAN, 100, "deposit"),
      tx(JAN, 40, "withdraw"),
      tx(FEB, 20, "deposit"),
      tx(MAR, 30, "withdraw"),
    ]);
    const trend = computeBalanceTrend(monthly);
    expect(trend.map((p) => p.balance)).toEqual([60, 80, 50]);
  });
});

describe("computePending", () => {
  it("counts transactions within the window of the latest date", () => {
    const latest = Date.UTC(2023, 5, 30);
    const day = 24 * 60 * 60 * 1000;
    const rows = [
      tx(latest, 100, "deposit"), // pending (latest)
      tx(latest - 3 * day, 40, "withdraw"), // pending (within 7d)
      tx(latest - 10 * day, 999, "deposit"), // settled (outside 7d)
    ];
    expect(computePending(rows)).toEqual({ count: 2, amount: 140 });
  });

  it("returns zeroes for an empty set", () => {
    expect(computePending([])).toEqual({ count: 0, amount: 0 });
  });
});

describe("percentChange", () => {
  it("computes a signed ratio with direction", () => {
    expect(percentChange(120, 100)).toEqual({ ratio: 0.2, direction: "up" });
    expect(percentChange(80, 100)).toMatchObject({ direction: "down" });
  });

  it("returns a null ratio when the prior baseline is zero", () => {
    expect(percentChange(50, 0)).toEqual({ ratio: null, direction: "up" });
    expect(percentChange(0, 0)).toEqual({ ratio: null, direction: "flat" });
  });
});

describe("splitByMidpoint", () => {
  it("splits rows into prior and current halves by date midpoint", () => {
    const rows = [
      tx(JAN, 1, "deposit"),
      tx(FEB, 1, "deposit"),
      tx(MAR, 1, "deposit"),
    ];
    const { prior, current } = splitByMidpoint(rows);
    // Midpoint sits in February; Jan is prior, Feb+Mar are current.
    expect(prior.map((r) => r.date)).toEqual([JAN]);
    expect(current.map((r) => r.date)).toEqual([FEB, MAR]);
  });
});

describe("computeMetrics", () => {
  it("derives totals, pending, and period deltas from one set of rows", () => {
    const rows = [
      tx(JAN, 100, "deposit"),
      tx(JAN, 20, "withdraw"),
      tx(MAR, 200, "deposit"),
      tx(MAR, 50, "withdraw"),
    ];
    const metrics = computeMetrics(rows);
    expect(metrics.totals).toEqual({ income: 300, expenses: 70, balance: 230 });
    // Prior half = Jan (income 100), current half = Mar (income 200) → +100%.
    expect(metrics.incomeDelta).toEqual({ ratio: 1, direction: "up" });
  });
});
