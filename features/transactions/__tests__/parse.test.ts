import { parseAmount, parseTransaction, parseTransactions } from "../parse";
import type { RawTransaction } from "../types";

const raw: RawTransaction = {
  date: 1682698259192,
  amount: "5565",
  transaction_type: "deposit",
  currency: "brl",
  account: "Baker Hughes",
  industry: "Oil and Gas Equipment",
  state: "TX",
};

describe("parseAmount", () => {
  it("converts cent strings to decimal currency units", () => {
    expect(parseAmount("5565")).toBe(55.65);
    expect(parseAmount("1480")).toBe(14.8);
    expect(parseAmount("0")).toBe(0);
  });
});

describe("parseTransaction", () => {
  it("maps every field and uses the index as the id", () => {
    expect(parseTransaction(raw, 7)).toEqual({
      id: 7,
      date: 1682698259192,
      amount: 55.65,
      type: "deposit",
      account: "Baker Hughes",
      industry: "Oil and Gas Equipment",
      state: "TX",
    });
  });

  it("narrows the type to withdraw for anything that isn't a deposit", () => {
    expect(
      parseTransaction({ ...raw, transaction_type: "withdraw" }, 0).type,
    ).toBe("withdraw");
    expect(
      parseTransaction({ ...raw, transaction_type: "other" }, 0).type,
    ).toBe("withdraw");
  });
});

describe("parseTransactions", () => {
  it("assigns sequential ids by array position", () => {
    const out = parseTransactions([raw, { ...raw, amount: "100" }]);
    expect(out.map((t) => t.id)).toEqual([0, 1]);
    expect(out[1].amount).toBe(1);
  });
});
