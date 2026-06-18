<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Financial Dashboard — project context

This repository is a **take-home technical challenge** for a Front End Pleno role
(BIX Tecnologia). It must be polished and production-minded: the reviewers
schedule a call afterwards to discuss the implementation, and a ≤5-minute Loom
walkthrough **in English** is part of the deliverable. Treat code quality,
clarity, and UX as first-class — this is an interview piece, not a throwaway.

## The goal

A **financial dashboard** that lets users analyze balances, revenue, expenses,
pending transactions, and transaction history. The app must be intuitive and
easy to navigate.

## Hard requirements (must all be met)

- **Login page** + a **Dashboard page protected by login**.
- **Global, dynamic filters** — all page content updates as filters change.
- **Summary cards**: revenue (deposits), expenses (withdraws), pending
  transactions, and total balance.
- **Charts**: a **stacked bar chart** and a **line chart** for visualizing
  transactions. Which series/dimensions to plot is our call.
- **Filtering** of transactions by **date, account, industry, and state**.
- A **sidebar exclusive to the Dashboard** with **Logout** and **Home** options.
- **Persist the session and the filter values without a database** (e.g.
  `localStorage` / cookies).
- **Responsive and interactive** design.
- **Next.js + TypeScript**, styling with **styled-components**.
- **README** with install instructions and any relevant notes.
- Use the provided `data/transactions.json` as the **only** data source — do not
  modify the file.

## Nice-to-haves (optional, score bonus — pursue after the hard requirements)

- Deploy to Vercel (or similar) and provide a live link.
- Component libraries (MUI, Chakra, …) and charting libs (Highcharts, Chart.js,
  Recharts, …). **Charting libraries are explicitly allowed** — don't hand-roll
  SVG charts unless there's a reason.
- Unit tests.
- Next.js caching.

> Constraint reminder: styling **must** be styled-components. If you add a
> component library, make sure it composes with styled-components and the theme
> rather than fighting it.

## Data model — `data/transactions.json`

~50,000 rows. Each record:

| field              | type   | meaning                                                                 |
| ------------------ | ------ | ----------------------------------------------------------------------- |
| `date`             | number | Transaction date, **EPOCH milliseconds**.                               |
| `amount`           | string | Value in **cents, no decimal separator**. `"5565"` means **55.65**.     |
| `transaction_type` | string | `"deposit"` = revenue, `"withdraw"` = expense.                          |
| `currency`         | string | Currency code (dataset is entirely `"brl"`).                            |
| `account`          | string | Company that is the source/destination of the transaction.             |
| `industry`         | string | Industry category the company belongs to.                              |
| `state`            | string | US-style 2-letter state code where the company is incorporated.        |

Observed shape of the dataset (useful for designing filters/aggregations):
- **50,000** rows — roughly balanced (~24.9k deposits / ~25.0k withdraws).
- **103** distinct accounts, **10** industries, **26** states, currency is only `brl`.
- Date range **2021-11-10 → 2023-11-30**.

**Gotchas:**
- `amount` is a string in cents → parse with `Number(amount) / 100` before any
  math or display. Never sum the raw strings.
- `date` is ms epoch → `new Date(date)`. Filters are by date *range*.
- 50k rows is enough that filtering/aggregation should be done efficiently
  (memoized derivations, avoid re-parsing on every render).

## Tech stack (already installed)

- **Next.js 16** (App Router) + **React 19** + **TypeScript**.
- **styled-components 6** with SSR via `lib/registry.tsx` (registered in
  `app/layout.tsx`). The Next compiler has `styledComponents: true` set in
  `next.config.ts`.
- No charting/test libs installed yet — add as needed (see nice-to-haves).

Scripts: `npm run dev` · `npm run build` · `npm run start` · `npm run lint`.

## Architecture & conventions already established

A reusable design system and component library are scaffolded. **Follow these
patterns; don't reinvent them.**

- **Design tokens** live in `styles/tokens/*` (colors, spacing, typography,
  breakpoints, shadows, borderRadius) and compose into a single `theme` object
  (`styles/theme.ts`). The theme is typed and augmented onto styled-components'
  `DefaultTheme` (`styles/styled.d.ts`), so `${({ theme }) => theme.colors.primary}`
  is fully autocompleted.
- **Never hardcode** colors/spacing/etc. in components — always read from
  `theme.*`. Colors already map domain concepts: `success` = deposits/credit,
  `danger` = withdraws/debit.
- **Component structure**: each component is a folder with `index.tsx` (logic,
  `"use client"` when needed), `styles.ts` (styled-components), and `types.ts`.
  Public props are plain (`variant`, `size`, …) and mapped to **transient props**
  (`$variant`, `$size`) internally so they never leak to the DOM.
- **Barrels**: import components from `@/components` and design-system pieces
  from `@/styles`. Keep these barrels updated when adding modules.
- **Layout primitives** already exist: `Container`, `Section`, `Stack`, `Grid`,
  `Flex`. Plus `Button`, `Input`, `Card` (`CardHeader`/`CardTitle`/
  `CardDescription`). Reuse them before writing new layout CSS.
- **Page-local styles** go next to the page as `*.styles.ts` (see
  `app/page.styles.ts`).
- Path alias `@/*` maps to the project root.
- `app/page.tsx` currently holds a **placeholder demo** showcasing the design
  system — it's expected to be replaced by the real dashboard/login flow.

## Current state

Foundation only: design system, primitives, SSR styled-components wiring, and the
dataset. **Not yet built**: auth/login, route protection, the dashboard layout +
sidebar, filters, summary cards, and charts. The `README.md` is still the
default create-next-app boilerplate and needs to be rewritten per the
requirements.

## Working agreements for agents

- Code, comments, identifiers, and UI copy are in **English** (the demo video is
  in English; keep the codebase consistent).
- Match the existing style: transient props, theme tokens, folder-per-component,
  concise purposeful comments like those already in the tree.
- Before using a Next.js 16 API, check `node_modules/next/dist/docs/` — this is
  not the Next.js in your training data (see the rules block at the top).
- Keep the bar high: this is an interview submission that will be reviewed live.
