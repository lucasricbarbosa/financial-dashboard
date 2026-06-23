function range(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i <= end; i += 1) out.push(i);
  return out;
}

export function getPageWindow(
  currentPage: number,
  pageCount: number,
  size = 3,
): number[] {
  if (pageCount <= size) return range(1, pageCount);

  const half = Math.floor(size / 2);
  const start = Math.max(1, Math.min(currentPage - half, pageCount - size + 1));
  return range(start, start + size - 1);
}
