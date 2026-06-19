import { EMPTY_FILTERS, applyFilters, isEmptyFilters } from "../filter";
import type { Transaction, TransactionFilters } from "../types";

const rows: Transaction[] = [
  {
    id: 0,
    date: 1000,
    amount: 10,
    type: "deposit",
    account: "A",
    industry: "Tech",
    state: "CA",
  },
  {
    id: 1,
    date: 2000,
    amount: 20,
    type: "withdraw",
    account: "B",
    industry: "Retail",
    state: "NY",
  },
  {
    id: 2,
    date: 3000,
    amount: 30,
    type: "deposit",
    account: "A",
    industry: "Retail",
    state: "TX",
  },
];

const filters = (patch: Partial<TransactionFilters>): TransactionFilters => ({
  ...EMPTY_FILTERS,
  ...patch,
});

describe("isEmptyFilters", () => {
  it("is true for the neutral selection", () => {
    expect(isEmptyFilters(EMPTY_FILTERS)).toBe(true);
  });

  it("is false once any dimension is constrained", () => {
    expect(isEmptyFilters(filters({ accounts: ["A"] }))).toBe(false);
    expect(isEmptyFilters(filters({ dateFrom: 1 }))).toBe(false);
  });
});

describe("applyFilters", () => {
  it("returns the source array unchanged when no filters are active", () => {
    expect(applyFilters(rows, EMPTY_FILTERS)).toBe(rows);
  });

  it("filters by account (multi-select)", () => {
    expect(
      applyFilters(rows, filters({ accounts: ["A"] })).map((r) => r.id),
    ).toEqual([0, 2]);
  });

  it("filters by an inclusive date range", () => {
    expect(
      applyFilters(rows, filters({ dateFrom: 2000, dateTo: 3000 })).map(
        (r) => r.id,
      ),
    ).toEqual([1, 2]);
  });

  it("combines dimensions with AND semantics", () => {
    const out = applyFilters(
      rows,
      filters({ accounts: ["A"], industries: ["Retail"] }),
    );
    expect(out.map((r) => r.id)).toEqual([2]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(applyFilters(rows, filters({ states: ["FL"] }))).toEqual([]);
  });
});
