"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import { getPageWindow } from "./range";
import { Control, Nav, PageButton } from "./styles";
import type { PaginationProps } from "./types";

export type { PaginationProps } from "./types";

/**
 * Pagination control: First · Prev · [three page numbers] · Next · Last.
 *
 * The border buttons are chevron-only and disable at the boundaries (First/Prev
 * on page 1, Next/Last on the last page). The middle always shows three page
 * numbers — the window slides so the current page stays inside it and never
 * shrinks below three (until there are fewer than three pages total). The active
 * page is filled (dark background, light text). Pages are 1-based.
 *
 * Renders nothing for a single page — there's nowhere to navigate.
 */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  className,
}: PaginationProps) {
  if (pageCount <= 1) return null;

  const pages = getPageWindow(page, pageCount);
  const atStart = page <= 1;
  const atEnd = page >= pageCount;

  return (
    <Nav aria-label="Pagination" className={className}>
      <Control
        type="button"
        onClick={() => onPageChange(1)}
        disabled={atStart}
        aria-label="First page"
      >
        <ChevronsLeft size={16} aria-hidden />
      </Control>
      <Control
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={atStart}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} aria-hidden />
      </Control>

      {pages.map((item) => (
        <PageButton
          key={item}
          type="button"
          $active={item === page}
          aria-current={item === page ? "page" : undefined}
          aria-label={`Page ${item}`}
          onClick={() => onPageChange(item)}
        >
          {item}
        </PageButton>
      ))}

      <Control
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={atEnd}
        aria-label="Next page"
      >
        <ChevronRight size={16} aria-hidden />
      </Control>
      <Control
        type="button"
        onClick={() => onPageChange(pageCount)}
        disabled={atEnd}
        aria-label="Last page"
      >
        <ChevronsRight size={16} aria-hidden />
      </Control>
    </Nav>
  );
}
