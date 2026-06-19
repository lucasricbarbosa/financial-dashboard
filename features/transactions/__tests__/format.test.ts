import {
  formatCurrencyBRL,
  formatSignedAmount,
  formatTransactionDate,
  formatTransactionType,
} from "../format";

// pt-BR currency output separates symbol and value with a non-breaking space
// (U+00A0 / U+202F depending on the ICU version); normalize whitespace so the
// assertions don't depend on which one the runtime uses.
const normalize = (value: string) => value.replace(/\s/g, " ");

describe("formatCurrencyBRL", () => {
  it("formats as BRL with a comma decimal separator", () => {
    expect(normalize(formatCurrencyBRL(55.65))).toBe("R$ 55,65");
  });

  it("is always non-negative (sign is conveyed separately)", () => {
    expect(normalize(formatCurrencyBRL(-55.65))).toBe("R$ 55,65");
  });
});

describe("formatSignedAmount", () => {
  it("prefixes deposits with a plus", () => {
    expect(normalize(formatSignedAmount(55.65, "deposit"))).toBe("+R$ 55,65");
  });

  it("prefixes withdraws with a true minus sign", () => {
    expect(formatSignedAmount(55.65, "withdraw").startsWith("−")).toBe(true);
  });
});

describe("formatTransactionDate", () => {
  it("formats epoch ms as a short en-US date", () => {
    // 2023-04-28T15:30:59Z — mid-day UTC, so the day is stable across timezones.
    expect(formatTransactionDate(1682698259192)).toBe("Apr 28, 2023");
  });
});

describe("formatTransactionType", () => {
  it("returns a human label", () => {
    expect(formatTransactionType("deposit")).toBe("Deposit");
    expect(formatTransactionType("withdraw")).toBe("Withdraw");
  });
});
