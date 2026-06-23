import { act, renderHook } from "@testing-library/react";

import type { Transaction } from "../types";
import { useTransactionsTable } from "../useTransactionsTable";

/** Builds `count` minimal rows with sequential ids. */
const makeRows = (count: number): Transaction[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    date: i,
    amount: i,
    type: i % 2 === 0 ? "deposit" : "withdraw",
    account: "A",
    industry: "Tech",
    state: "CA",
  }));

describe("useTransactionsTable", () => {
  it("paginates the source into pages of pageSize", () => {
    const { result } = renderHook(() =>
      useTransactionsTable({ source: makeRows(25), pageSize: 10 }),
    );

    expect(result.current.totalRows).toBe(25);
    expect(result.current.pageCount).toBe(3);
    expect(result.current.pageRows).toHaveLength(10);
    expect(result.current.pageRows[0].id).toBe(0);
    expect(result.current.rangeStart).toBe(1);
    expect(result.current.rangeEnd).toBe(10);
  });

  it("advances pages and slices the right rows", () => {
    const rows = makeRows(25);
    const { result } = renderHook(() =>
      useTransactionsTable({ source: rows, pageSize: 10 }),
    );

    act(() => result.current.nextPage());
    expect(result.current.pageIndex).toBe(1);
    expect(result.current.pageRows[0].id).toBe(10);

    act(() => result.current.goToPage(2));
    expect(result.current.pageRows).toHaveLength(5); // last page remainder
    expect(result.current.rangeEnd).toBe(25);
  });

  it("clamps navigation to the valid page range", () => {
    const rows = makeRows(25);
    const { result } = renderHook(() =>
      useTransactionsTable({ source: rows, pageSize: 10 }),
    );

    act(() => result.current.goToPage(99));
    expect(result.current.pageIndex).toBe(2);

    act(() => result.current.prevPage());
    act(() => result.current.prevPage());
    act(() => result.current.prevPage());
    expect(result.current.pageIndex).toBe(0);
  });

  it("resets to the first page when the rows change (e.g. filters applied)", () => {
    const { result, rerender } = renderHook(
      ({ source }) => useTransactionsTable({ source, pageSize: 10 }),
      { initialProps: { source: makeRows(25) } },
    );

    act(() => result.current.goToPage(2));
    expect(result.current.pageIndex).toBe(2);

    rerender({ source: makeRows(8) });
    expect(result.current.pageIndex).toBe(0);
  });

  it("reports a single empty page for an empty source", () => {
    const { result } = renderHook(() =>
      useTransactionsTable({ source: [], pageSize: 10 }),
    );

    expect(result.current.pageCount).toBe(1);
    expect(result.current.totalRows).toBe(0);
    expect(result.current.rangeStart).toBe(0);
    expect(result.current.rangeEnd).toBe(0);
  });
});
