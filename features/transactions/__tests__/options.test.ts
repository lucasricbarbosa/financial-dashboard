import { deriveFilterOptions } from "../options";
import type { Transaction } from "../types";

const row = (patch: Partial<Transaction>): Transaction => ({
  id: 0,
  date: 0,
  amount: 0,
  type: "deposit",
  account: "Acme",
  industry: "Tech",
  state: "CA",
  ...patch,
});

describe("deriveFilterOptions", () => {
  it("returns empty, stable option lists for an empty dataset", () => {
    const out = deriveFilterOptions([]);
    expect(out).toEqual({ accounts: [], industries: [], states: [] });
  });

  it("collects distinct values across each dimension", () => {
    const rows = [
      row({ account: "Acme", industry: "Tech", state: "CA" }),
      row({ account: "Globex", industry: "Retail", state: "NY" }),
      row({ account: "Acme", industry: "Tech", state: "CA" }), // duplicates
    ];

    const out = deriveFilterOptions(rows);

    expect(out.accounts).toEqual(["Acme", "Globex"]);
    expect(out.industries).toEqual(["Retail", "Tech"]);
    expect(out.states).toEqual(["CA", "NY"]);
  });

  it("sorts each dimension alphabetically", () => {
    const rows = [
      row({ account: "Zeta", industry: "Mining", state: "TX" }),
      row({ account: "Alpha", industry: "Banking", state: "AL" }),
      row({ account: "Mu", industry: "Health", state: "NV" }),
    ];

    const out = deriveFilterOptions(rows);

    expect(out.accounts).toEqual(["Alpha", "Mu", "Zeta"]);
    expect(out.industries).toEqual(["Banking", "Health", "Mining"]);
    expect(out.states).toEqual(["AL", "NV", "TX"]);
  });
});
