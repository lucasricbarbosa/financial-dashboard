# BIX Financial — Dashboard

A login-protected financial dashboard for analyzing balances, revenue,
expenses, pending transactions, and transaction history. Built with **Next.js 16
(App Router)**, **React 19**, **TypeScript**, and **styled-components**, over a
~50,000-row dataset (`data/transactions.json`).

Everything on the dashboard is driven by a single set of **global, dynamic
filters**: change a filter and the summary cards, both charts, and the
transactions table update together.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Visiting any protected route while signed out redirects you to **`/login`**.

### Demo credentials

Authentication is a **demo with no backend or database**. Any input that passes
validation is accepted:

- **Email** — any valid email format (e.g. `you@company.com`)
- **Password** — any value with **6 or more characters**

## Scripts

```bash
npm run dev          # start the dev server
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
npm run test         # Jest + React Testing Library
npm run format       # Prettier (write) · format:check to verify
```

## Tech stack

- **Next.js 16 (App Router)** + **React 19** + **TypeScript**.
- **styled-components 6** for all styling, SSR-rendered via `lib/registry.tsx`.
  A token-based design system lives in `styles/` (colors, spacing, typography,
  shadows, radii) and is typed onto the theme — components read every value from
  `theme.*`, never hardcoded.
- **Light/dark theming** via CSS variables toggled by a single `dark` class on
  `<html>` (instant, no re-render, no flash), with a pre-paint script in
  `app/layout.tsx`.
- **Recharts** for the charts (see [Charts](#charts-recharts)).
- **radix-ui** for accessible primitives (the filter dropdowns use `Popover`;
  the theme toggle uses `RadioGroup`), styled with the theme.
- **Jest + React Testing Library** for unit/interaction tests.

## Key decisions

### Authentication & route protection

DB-free but wired end to end. On a valid login a token is written to the
`bix_session` **cookie** (`features/auth/session.ts`) — a cookie rather than
`localStorage` so the server can read it. `proxy.ts` (Next 16's renamed
**middleware**) guards every route: unauthenticated users hitting the dashboard
are redirected to `/login`, and authenticated users hitting `/login` are sent to
`/`. Logout clears the cookie.

> **Next.js 16 note:** the `middleware` convention was renamed to `proxy` in
> v16. `proxy.ts` _is_ the middleware the brief asks for.

### The data layer (parse once, filter once)

`data/transactions.json` is read with `fs` at runtime (never bundled) and parsed
**once** per server process (`features/transactions/data.ts`). Parsing converts
the two awkward fields up front: `amount` is a **cents string** (`"5565"` →
`55.65`) and `date` is **epoch ms**. From there the dashboard runs one pipeline:

```
raw rows ──parse──▶ Transaction[] ──applyFilters──▶ filtered rows ──▶ { cards, charts, table }
```

`useDashboardData` (`features/transactions/useDashboardData.ts`) owns this
pipeline. Filtering happens **once**, and every widget reads the same
`filteredRows` — they can never drift out of sync, and the 50k rows are never
re-parsed or re-filtered per widget. Each stage is memoized on its own input, so
changing filters reruns the aggregations once.

### "Pending" definition

The dataset has no status field, so "pending" is defined deterministically: a
transaction is **awaiting settlement** when it falls within **7 days
(`PENDING_WINDOW_DAYS`)** of the most recent transaction _currently in view_.
This is filter-aware (the "most recent" date comes from the filtered rows) and
needs no wall-clock `now`, which keeps it stable across reloads and tests.

### Charts (Recharts)

A charting library is explicitly allowed by the brief, so the charts use
**Recharts** rather than hand-rolled SVG: it's React-first, composes cleanly
with the styled-components theme (series colors come from the `chart*` tokens),
and is responsive out of the box.

- **Income vs Expenses** — a **stacked bar chart** of monthly deposits vs
  withdraws.
- **Balance Trend** — a **line chart** of the cumulative net balance per month.

Both read from aggregates derived from the shared filtered rows
(`aggregateByMonth`, `computeBalanceTrend`).

### Global filters — architecture

The filter bar (`components/dashboard/FilterBar/`, modeled on the "Meridian"
design reference) is the single control surface for the whole dashboard:

- **Date range** (two inclusive bounds), and **Account / Industry / State**
  multi-select dropdowns. Options are **derived from the data itself** (distinct,
  sorted — `deriveFilterOptions`), never hardcoded. Account (~103 values) is
  searchable; every selection is removable via chips, plus a clear-all action.
- **One source of truth.** Filter state lives in a tiny external store
  (`features/transactions/filtersStore.ts`) read through `useFilters()` with
  `useSyncExternalStore`. Any widget subscribes without prop-drilling — the same
  pattern `DashboardLayout` uses for the session cookie. Filters compose with
  **AND** semantics; an empty dimension means "no constraint".
- **Dynamic.** Because the store is the input to `useDashboardData`, changing any
  filter recomputes the cards, charts, and table together. When filters change,
  the table **resets to page 1** (the table resets whenever the filtered rows it
  receives change identity).
- **Date handling.** `<input type="date">` values are converted to epoch-ms
  bounds in the UI layer (`dateRange.ts`) — start-of-day for the lower bound,
  **end-of-day for the upper bound** so the range is inclusive. The filtering
  engine itself only ever compares plain epoch numbers, so it stays
  timezone-agnostic and trivially testable.

### Persistence (no database)

Filter values persist to **`localStorage`** under `bix_filters`, the same
"no-DB" approach the theme uses (`theme`) and consistent with the cookie-based
session. The store reads storage at module load, so the first client render
already reflects the saved filters, and it mirrors changes across tabs via the
`storage` event. The state shape is plain JSON (string arrays + nullable
numbers), and deserialization is defensive — unexpected/corrupt values fall back
to "no constraint".

> SSR renders the neutral (unfiltered) snapshot — there's no `localStorage` on
> the server — and the client reconciles to the persisted selection on mount via
> `useSyncExternalStore` (no hydration mismatch).

## Where things live

```
app/
  (auth)/login/page.tsx            # public login route (server shell)
  page.tsx                         # dashboard at "/", protected; loads + parses data
components/
  auth/                            # LoginScreen, LoginForm, BrandPanel, LogoutButton
  dashboard/
    DashboardLayout / Sidebar      # dashboard-only chrome (Home + Logout)
    FilterBar/                     # global filter bar (dropdowns, date range, chips)
    SummaryCards / Charts          # KPI cards + stacked-bar & line charts
    TransactionsTable              # paginated history
  ui/                              # Button, Input, Field, Card, Pagination, Toast, …
features/
  auth/                            # schema, fake login, cookie session helpers, proxy logic
  transactions/
    data.ts                        # server-only loader (fs, memoized)
    parse.ts / format.ts           # cents+epoch parsing; BRL/date formatters
    filter.ts                      # applyFilters (the single filtering stage)
    aggregate.ts                   # cards/charts aggregations (pure)
    options.ts / dateRange.ts      # distinct dropdown options; date<->epoch bounds
    filtersStore.ts / useFilters.ts# persisted global filter store + hook
    useDashboardData.ts            # the source→filtered→aggregated pipeline
    useTransactionsTable.ts        # source→filtered→paginated, resets page on change
styles/                            # design tokens, theme, GlobalStyle, ThemeProvider
proxy.ts                           # route protection (Next 16 "middleware")
```

## Testing

```bash
npm run test
```

Jest + React Testing Library (configured via `next/jest`). Coverage includes:

- **Filtering logic** (`filter.ts`) — inclusive date ranges (ms-epoch),
  single-dimension and combined (AND) filters, and the match-all empty case.
- **Option derivation** (`options.ts`) — distinct, sorted values per dimension.
- **Date bounds** (`dateRange.ts`) — start/end-of-day, inclusivity, round-trips.
- **Filter persistence** (`filtersStore.ts`) — serialize/deserialize round-trip
  and defensive parsing of malformed/partial storage.
- **Filter bar** (interaction) — opening a dropdown and selecting a value updates
  the derived output, shows a removable chip, and clears; account search filters
  the list.
- **Table pagination** — paging, clamping, and reset-to-page-1 when the rows
  change.
- Plus the auth layer (schema, session helpers, LoginForm) and summary cards.
