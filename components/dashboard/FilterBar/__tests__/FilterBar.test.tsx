import userEvent from "@testing-library/user-event";

import {
  applyFilters,
  clearAllFilters,
  deriveFilterOptions,
  useFilters,
} from "@/features/transactions";
import type { Transaction } from "@/features/transactions";
import { renderWithTheme, screen, within } from "@/test/test-utils";

import { FilterBar } from "../index";

const row = (id: number, patch: Partial<Transaction>): Transaction => ({
  id,
  date: 0,
  amount: 1,
  type: "deposit",
  account: "Acme",
  industry: "Tech",
  state: "CA",
  ...patch,
});

const ROWS: Transaction[] = [
  row(0, { account: "Acme", industry: "Tech", state: "CA" }),
  row(1, { account: "Globex", industry: "Retail", state: "NY" }),
  row(2, { account: "Initech", industry: "Tech", state: "TX" }),
];

/**
 * Renders the bar alongside a live read-out of how many rows survive the
 * current filters — the "derived output" the bar is supposed to drive.
 */
function Harness() {
  const { filters } = useFilters();
  const matched = applyFilters(ROWS, filters).length;
  return (
    <>
      <FilterBar options={deriveFilterOptions(ROWS)} />
      <div data-testid="matched">{matched}</div>
    </>
  );
}

afterEach(() => {
  clearAllFilters();
  window.localStorage.clear();
});

describe("FilterBar", () => {
  it("renders the label, date range, and one trigger per dimension", () => {
    renderWithTheme(<FilterBar options={deriveFilterOptions(ROWS)} />);

    expect(screen.getByText("Filters")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /select date range/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /filter by account/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /filter by industry/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /filter by state/i }),
    ).toBeInTheDocument();
  });

  it("filters the derived output, shows a chip, and clears", async () => {
    const user = userEvent.setup();
    renderWithTheme(<Harness />);

    expect(screen.getByTestId("matched")).toHaveTextContent("3");

    await user.click(
      screen.getByRole("button", { name: /filter by industry/i }),
    );
    await user.click(await screen.findByRole("option", { name: "Tech" }));

    expect(screen.getByTestId("matched")).toHaveTextContent("2");

    expect(
      screen.getByRole("button", { name: /remove industry filter tech/i }),
    ).toBeInTheDocument();
    const clear = screen.getByRole("button", { name: /clear \(1\)/i });
    expect(clear).toBeInTheDocument();

    await user.click(clear);
    expect(screen.getByTestId("matched")).toHaveTextContent("3");
    expect(
      screen.queryByRole("button", { name: /clear/i }),
    ).not.toBeInTheDocument();
  });

  it("searches within the account dropdown", async () => {
    const user = userEvent.setup();
    renderWithTheme(<FilterBar options={deriveFilterOptions(ROWS)} />);

    await user.click(
      screen.getByRole("button", { name: /filter by account/i }),
    );

    const search = await screen.findByLabelText(/search account/i);
    await user.type(search, "glob");

    const listbox = screen.getByRole("listbox", { name: "Account" });
    expect(
      within(listbox).getByRole("option", { name: "Globex" }),
    ).toBeInTheDocument();
    expect(within(listbox).queryByRole("option", { name: "Acme" })).toBeNull();
  });
});
