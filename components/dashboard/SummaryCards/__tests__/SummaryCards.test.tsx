import { computeMetrics } from "@/features/transactions";
import type { Transaction, TransactionType } from "@/features/transactions";
import { renderWithTheme, screen } from "@/test/test-utils";

import { SummaryCards } from "../index";

function tx(date: number, amount: number, type: TransactionType): Transaction {
  return {
    id: 0,
    date,
    amount,
    type,
    account: "Acme",
    industry: "Tech",
    state: "CA",
  };
}

const JAN = Date.UTC(2023, 0, 15);
const MAR = Date.UTC(2023, 2, 15);

describe("SummaryCards", () => {
  it("renders each card's label and BRL-formatted value", () => {
    const rows = [
      tx(JAN, 100, "deposit"), // income
      tx(JAN, 40, "withdraw"), // expense
      tx(MAR, 300, "deposit"), // income
      tx(MAR, 60, "withdraw"), // expense
    ];
    const metrics = computeMetrics(rows);

    renderWithTheme(<SummaryCards metrics={metrics} />);

    expect(screen.getByText("Total Income")).toBeInTheDocument();
    expect(screen.getByText("Total Expenses")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Total Balance")).toBeInTheDocument();

    expect(screen.getByText(/R\$\s?400,00/)).toBeInTheDocument();
    expect(screen.getByText(/R\$\s?100,00/)).toBeInTheDocument();
    expect(screen.getByText(/R\$\s?300,00/)).toBeInTheDocument();
  });

  it("shows the pending count with the awaiting-settlement subtext", () => {
    const rows = [tx(MAR, 250, "deposit")];
    const metrics = computeMetrics(rows);

    renderWithTheme(<SummaryCards metrics={metrics} />);

    expect(screen.getByText(/awaiting settlement/i)).toBeInTheDocument();
  });
});
