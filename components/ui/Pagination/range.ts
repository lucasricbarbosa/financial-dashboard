function range(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i <= end; i += 1) out.push(i);
  return out;
}

/**
 * The window of page numbers to render between the chevron controls — always
 * `size` numbers when there are at least that many pages, sliding so the
 * current page stays inside it without ever exceeding the first/last page. With
 * fewer than `size` pages it returns all of them.
 *
 * Pages are 1-based. Examples (size 3, current page in brackets):
 *   getPageWindow(1, 10)  → [[1], 2, 3]
 *   getPageWindow(5, 10)  → [4, [5], 6]
 *   getPageWindow(10, 10) → [8, 9, [10]]
 *   getPageWindow(1, 2)   → [[1], 2]
 */
export function getPageWindow(
  currentPage: number,
  pageCount: number,
  size = 3,
): number[] {
  if (pageCount <= size) return range(1, pageCount);

  // Center the window on the current page, then clamp it to the valid range so
  // it never starts before page 1 or runs past the last page.
  const half = Math.floor(size / 2);
  const start = Math.max(1, Math.min(currentPage - half, pageCount - size + 1));
  return range(start, start + size - 1);
}
