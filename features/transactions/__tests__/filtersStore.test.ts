import { EMPTY_FILTERS } from "../filter";
import { deserializeFilters, serializeFilters } from "../filtersStore";
import type { TransactionFilters } from "../types";

describe("filters serialization", () => {
  it("round-trips a populated selection", () => {
    const filters: TransactionFilters = {
      dateFrom: 1000,
      dateTo: 2000,
      accounts: ["Acme", "Globex"],
      industries: ["Tech"],
      states: ["CA", "NY"],
    };

    expect(deserializeFilters(serializeFilters(filters))).toEqual(filters);
  });

  it("falls back to the neutral selection for missing/blank input", () => {
    expect(deserializeFilters(null)).toBe(EMPTY_FILTERS);
    expect(deserializeFilters("")).toBe(EMPTY_FILTERS);
  });

  it("falls back to the neutral selection for malformed JSON", () => {
    expect(deserializeFilters("{not json")).toBe(EMPTY_FILTERS);
  });

  it("drops values of the wrong type instead of trusting storage", () => {
    const raw = JSON.stringify({
      dateFrom: "oops",
      dateTo: 2000,
      accounts: ["Acme", 42, null, "Globex"],
      industries: "Tech", // not an array
      states: ["CA"],
    });

    expect(deserializeFilters(raw)).toEqual({
      dateFrom: null,
      dateTo: 2000,
      accounts: ["Acme", "Globex"],
      industries: [],
      states: ["CA"],
    });
  });

  it("returns the shared empty reference when a parsed payload has no constraints", () => {
    const raw = JSON.stringify({
      dateFrom: null,
      dateTo: null,
      accounts: [],
      industries: [],
      states: [],
    });
    expect(deserializeFilters(raw)).toBe(EMPTY_FILTERS);
  });
});
