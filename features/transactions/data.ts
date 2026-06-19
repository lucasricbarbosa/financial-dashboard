import { readFile } from "node:fs/promises";
import path from "node:path";

import { parseTransactions } from "./parse";
import type { RawTransaction, Transaction } from "./types";

/**
 * Server-only data source for the dashboard.
 *
 * Reads and parses `data/transactions.json` (~50k rows) exactly once and
 * memoizes the promise for the lifetime of the server process, so the rows are
 * parsed a single time rather than on every request or render.
 *
 * The file is read with `fs` at runtime — deliberately NOT `import`ed — so the
 * ~11 MB JSON is never inlined into the client or server bundle. Import this
 * only from server components (e.g. `app/page.tsx`); it is intentionally absent
 * from the feature's client-safe barrel.
 */
let cached: Promise<Transaction[]> | null = null;

async function load(): Promise<Transaction[]> {
  const file = path.join(process.cwd(), "data", "transactions.json");
  const json = await readFile(file, "utf-8");
  const raw = JSON.parse(json) as RawTransaction[];
  return parseTransactions(raw);
}

/** Returns the parsed dataset, loading + parsing it on first call only. */
export function getTransactions(): Promise<Transaction[]> {
  if (!cached) cached = load();
  return cached;
}
