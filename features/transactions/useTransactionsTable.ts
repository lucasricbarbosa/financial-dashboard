"use client";

import { useCallback, useMemo, useState } from "react";

import { EMPTY_FILTERS, applyFilters } from "./filter";
import type { Transaction, TransactionFilters } from "./types";

/** Default rows per page. A single constant so it's trivial to tune/lift later. */
export const DEFAULT_PAGE_SIZE = 10;

export interface UseTransactionsTableOptions {
  /** Raw, unfiltered source rows (the full parsed dataset). */
  source: Transaction[];
  /** Active global filters. Defaults to a neutral, match-all selection. */
  filters?: TransactionFilters;
  /** Rows per page. */
  pageSize?: number;
}

export interface TransactionsTableModel {
  /** Rows after filtering — the "derived" stage feeding pagination. */
  filteredRows: Transaction[];
  /** The current page's slice — never more than `pageSize` rows. */
  pageRows: Transaction[];
  /** Zero-based, clamped to the valid range. */
  pageIndex: number;
  pageCount: number;
  pageSize: number;
  totalRows: number;
  /** 1-based index of the first row on the page (0 when empty) — for "1–10 of N". */
  rangeStart: number;
  /** 1-based index of the last row on the page. */
  rangeEnd: number;
  goToPage: (pageIndex: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

/**
 * Drives the transactions table through three explicit, separately memoized
 * stages so future global filters slot in without a rewrite:
 *
 *   source  ──applyFilters──▶  filteredRows  ──slice──▶  pageRows
 *
 * Pagination always consumes `filteredRows`, so whatever the filter stage
 * produces is what gets paginated. When `filters` change the table snaps back
 * to the first page (one effect dependency — the intended extension point).
 */
export function useTransactionsTable({
  source,
  filters = EMPTY_FILTERS,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseTransactionsTableOptions): TransactionsTableModel {
  const [pageIndex, setPageIndex] = useState(0);

  // Reset to the first page whenever the active filters change. This is the
  // React-recommended "adjust state during render" pattern (no effect, no
  // cascading render) and the one-line hook the future filter UI plugs into —
  // pagination needs no other changes.
  const [prevFilters, setPrevFilters] = useState(filters);
  if (prevFilters !== filters) {
    setPrevFilters(filters);
    setPageIndex(0);
  }

  // Stage 1 → 2: source → filtered. Recomputed only when source or filters change.
  const filteredRows = useMemo(
    () => applyFilters(source, filters),
    [source, filters],
  );

  const totalRows = filteredRows.length;
  const pageCount = Math.max(1, Math.ceil(totalRows / pageSize));

  // Clamp during render so the slice stays correct even on the render before
  // the reset effect fires (e.g. filters shrink the result below the old page).
  const safePageIndex = Math.min(pageIndex, pageCount - 1);
  const start = safePageIndex * pageSize;

  // Stage 2 → 3: filtered → current page slice.
  const pageRows = useMemo(
    () => filteredRows.slice(start, start + pageSize),
    [filteredRows, start, pageSize],
  );

  const goToPage = useCallback(
    (next: number) => {
      setPageIndex(Math.max(0, Math.min(next, pageCount - 1)));
    },
    [pageCount],
  );
  const nextPage = useCallback(() => {
    setPageIndex((current) => Math.min(current + 1, pageCount - 1));
  }, [pageCount]);
  const prevPage = useCallback(() => {
    setPageIndex((current) => Math.max(current - 1, 0));
  }, []);

  return {
    filteredRows,
    pageRows,
    pageIndex: safePageIndex,
    pageCount,
    pageSize,
    totalRows,
    rangeStart: totalRows === 0 ? 0 : start + 1,
    rangeEnd: Math.min(start + pageSize, totalRows),
    goToPage,
    nextPage,
    prevPage,
  };
}
