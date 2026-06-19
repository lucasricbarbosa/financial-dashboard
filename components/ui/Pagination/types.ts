export interface PaginationProps {
  /** Current page, 1-based. */
  page: number;
  /** Total number of pages (assumed ≥ 1). */
  pageCount: number;
  /** Called with the requested 1-based page when the user navigates. */
  onPageChange: (page: number) => void;
  /** Forwarded to the root element (e.g. for styled-components composition). */
  className?: string;
}

/** Transient prop consumed by the styled page button (not forwarded to the DOM). */
export interface StyledPageButtonProps {
  $active?: boolean;
}
