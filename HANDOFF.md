# Handoff — Financial Dashboard

> Working state for the next session/agent. For the full challenge brief, data
> model, and conventions, read **`AGENTS.md`** first — this file only covers
> where things stand and what's next.

_Last updated: 2026-06-17_

## TL;DR

A take-home challenge: a login-protected financial dashboard (cards, charts,
global filters, sidebar) built on **Next.js 16 + TypeScript + styled-components**,
data from `data/transactions.json`. So far the **foundation** is in place — design
system, theming (light/dark), tooling. The **actual dashboard features are not
built yet.**

## What's done

### Tooling

- **Prettier** configured (`.prettierrc.json`, `.prettierignore`) with
  `@trivago/prettier-plugin-sort-imports` (import groups: `react` → `next` →
  third-party → `@/*` → relative). Scripts: `npm run format`, `npm run format:check`.
- The whole tree is formatted; keep it that way before committing.

### Design system (`styles/`)

- Theme tokens: `colors`, `spacing`, `typography`, `breakpoints`/`media`,
  `shadows`, `borderRadius` — composed in `styles/theme.ts`, typed onto
  styled-components' `DefaultTheme` (`styles/styled.d.ts`). Read values via
  `${({ theme }) => theme.…}`; never hardcode.

### Light/Dark theming (done — see commit/diff)

- **CSS-variable strategy**: the palette (the user's oklch values) lives as CSS
  variables in `styles/GlobalStyle.ts` under `:root` (light) and `.dark` (dark).
  Theme tokens in `styles/tokens/colors.ts` reference `var(--token)`. Switching
  themes is a single `dark` class toggle on `<html>` — instant, no React
  re-render, no flash, SSR-safe.
- **`styles/ThemeProvider.tsx`** exposes `useTheme()` → `{ scheme, setScheme,
toggle }`. Persists to `localStorage` (key `theme`, exported as
  `THEME_STORAGE_KEY`), syncs across tabs via the `storage` event.
- **No-flash script**: inline script in `app/layout.tsx` applies saved/system
  scheme before paint; `<html suppressHydrationWarning>` is set because the
  script mutates the class.
- **`ThemeToggle`** (`components/ui/ThemeToggle/`): Radix `RadioGroup` styled with
  theme tokens + `lucide-react` `Sun`/`Moon` icons. Mounted-guard via `value=""`
  avoids hydration mismatch. Currently rendered in the home-page header.
- Semantic tokens available for the dashboard: `card`, `mutedForeground`,
  `accent`, `ring`, `chart1–5`, and the full `sidebar*` set. Legacy aliases
  (`text`, `surface`, `danger`, …) are kept so existing components are unchanged.

### Component library (`components/ui/`)

- Primitives: `Container`, `Section`, `Stack`, `Grid`, `Flex`. Controls:
  `Button`, `Input`, `Card` (+ `CardHeader/Title/Description`), `ThemeToggle`.
- **Convention**: folder per component with `index.tsx` (logic, `"use client"`
  when needed), `styles.ts` (styled-components), `types.ts`. Public props are
  plain; mapped to transient `$props` internally so nothing leaks to the DOM.
- Re-exported from the barrel `components/index.ts` (note: components now live
  under `components/ui/*`). Import from `@/components`.

### Dependencies installed

- `radix-ui` (unified package — `import { RadioGroup } from "radix-ui"`),
  `lucide-react`, `styled-components`. No charting or test libs yet.

## What's NOT done (the actual challenge requirements)

In rough priority order:

1. **Auth**: a login page + route protection for the dashboard. Session must
   persist without a DB (cookie/localStorage). No real backend — mock it.
2. **Dashboard layout** with a **sidebar** (Dashboard-only) containing **Home**
   and **Logout**.
3. **Data layer**: load/parse `data/transactions.json` (50k rows). Remember:
   `amount` is a string in **cents** (`Number(amount) / 100`); `date` is **ms
   epoch**. Aggregate efficiently (memoize; don't re-parse per render).
4. **Global filters** (date range, account, industry, state) that drive **all**
   page content. Filter values must persist without a DB.
5. **Summary cards**: revenue (deposits), expenses (withdraws), pending
   transactions, total balance.
6. **Charts**: a stacked bar chart and a line chart (pick a charting lib —
   allowed; Recharts/Chart.js/Highcharts).
7. **Responsive** behavior across the above.
8. **README** rewrite (still create-next-app boilerplate): install + run steps,
   decisions, notes.

Nice-to-haves (bonus): Vercel deploy, unit tests, Next.js caching.

## How to run / verify

```bash
npm run dev            # http://localhost:3000
npm run build          # production build (currently passes)
npx tsc --noEmit       # typecheck (currently clean)
npm run format:check   # prettier
```

Last verified: `tsc` clean, `npm run build` succeeds (static prerender of `/`).

## Gotchas / open items

- **Stray lockfile**: a second `package-lock.json` exists at the parent
  `C:\Users\lucas\Documents\projects\`, which makes Turbopack warn about an
  inferred workspace root. Remove it or set `turbopack.root` in `next.config.ts`.
- **Next.js 16 is not the Next you know** — check `node_modules/next/dist/docs/`
  before using an API (see `AGENTS.md`).
- Styling **must** stay styled-components (no Tailwind in the app, despite the
  palette originating from a Tailwind file).
- Nothing is committed yet — working tree has the component move
  (`components/* → components/ui/*`), theming, and tooling changes uncommitted.
