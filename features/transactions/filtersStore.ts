"use client";

import { EMPTY_FILTERS, isEmptyFilters } from "./filter";
import type { TransactionFilters } from "./types";

/**
 * The single source of truth for the global dashboard filters.
 *
 * Filters are kept in a tiny external store (subscribe / getSnapshot) rather
 * than React state so any widget can read them via `useSyncExternalStore`
 * without prop-drilling, exactly as `DashboardLayout` already reads the session
 * cookie. The store persists every change to `localStorage` — the project's
 * "no database" persistence story, the same approach the theme uses — and
 * mirrors changes across tabs through the `storage` event.
 *
 * The whole `TransactionFilters` shape is plain JSON (string arrays + nullable
 * numbers), so it serializes cleanly with no custom encoding.
 */

/** localStorage key. Namespaced like the `bix_session` cookie. */
export const FILTERS_STORAGE_KEY = "bix_filters";

type Dimension = "accounts" | "industries" | "states";

/* ------------------------------------------------------------------ *
 * Serialization (pure, exported for tests)
 * ------------------------------------------------------------------ */

export function serializeFilters(filters: TransactionFilters): string {
  return JSON.stringify(filters);
}

/**
 * Parses a stored value back into a `TransactionFilters`, defensively — storage
 * is untrusted (a user could hand-edit it, or an older shape could linger), so
 * every field is validated and anything unexpected falls back to "no
 * constraint". Returns the shared `EMPTY_FILTERS` reference when nothing is set.
 */
export function deserializeFilters(raw: string | null): TransactionFilters {
  if (!raw) return EMPTY_FILTERS;

  try {
    const data = JSON.parse(raw) as Partial<TransactionFilters>;

    const asStrings = (value: unknown): string[] =>
      Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [];
    const asEpoch = (value: unknown): number | null =>
      typeof value === "number" && Number.isFinite(value) ? value : null;

    const next: TransactionFilters = {
      dateFrom: asEpoch(data.dateFrom),
      dateTo: asEpoch(data.dateTo),
      accounts: asStrings(data.accounts),
      industries: asStrings(data.industries),
      states: asStrings(data.states),
    };

    return isEmptyFilters(next) ? EMPTY_FILTERS : next;
  } catch {
    return EMPTY_FILTERS;
  }
}

/* ------------------------------------------------------------------ *
 * Store internals
 * ------------------------------------------------------------------ */

function readStored(): TransactionFilters {
  if (typeof window === "undefined") return EMPTY_FILTERS;
  try {
    return deserializeFilters(window.localStorage.getItem(FILTERS_STORAGE_KEY));
  } catch {
    return EMPTY_FILTERS;
  }
}

let current: TransactionFilters = readStored();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(filters: TransactionFilters): void {
  if (typeof window === "undefined") return;
  try {
    if (isEmptyFilters(filters)) {
      window.localStorage.removeItem(FILTERS_STORAGE_KEY);
    } else {
      window.localStorage.setItem(
        FILTERS_STORAGE_KEY,
        serializeFilters(filters),
      );
    }
  } catch {}
}

function set(next: TransactionFilters): void {
  if (next === current) return;
  current = next;
  persist(next);
  emit();
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== FILTERS_STORAGE_KEY) return;
    current = deserializeFilters(event.newValue);
    emit();
  });
}

/* ------------------------------------------------------------------ *
 * useSyncExternalStore contract
 * ------------------------------------------------------------------ */

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFiltersSnapshot(): TransactionFilters {
  return current;
}

/** SSR snapshot: no `localStorage`, so the server always renders unfiltered. */
export function getServerFiltersSnapshot(): TransactionFilters {
  return EMPTY_FILTERS;
}

/* ------------------------------------------------------------------ *
 * Mutators — stable module-level identities, safe as effect/memo deps.
 * ------------------------------------------------------------------ */

/** Replace the inclusive date bounds (either may be `null` = open-ended). */
export function setDateRange(
  dateFrom: number | null,
  dateTo: number | null,
): void {
  set({ ...current, dateFrom, dateTo });
}

/** Add or remove a value from one categorical dimension. */
export function toggleFilterValue(dimension: Dimension, value: string): void {
  const selected = current[dimension];
  const next = selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value];
  set({ ...current, [dimension]: next });
}

/** Remove a single value from a dimension (used by the active-filter chips). */
export function removeFilterValue(dimension: Dimension, value: string): void {
  set({
    ...current,
    [dimension]: current[dimension].filter((item) => item !== value),
  });
}

/** Reset every dimension back to "no constraint". */
export function clearAllFilters(): void {
  set(EMPTY_FILTERS);
}
