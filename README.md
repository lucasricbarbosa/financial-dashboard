# BIX Financial — Dashboard

A login-protected financial dashboard built with **Next.js 16 (App Router)**,
**React 19**, **TypeScript**, and **styled-components**. This README currently
documents setup and the **authentication layer**; dashboard features (summary
cards, charts, global filters, sidebar) are tracked separately in `HANDOFF.md`.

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

## Authentication

The auth flow is intentionally simple and DB-free, but wired end to end.

- **Validation** — `react-hook-form` + `zod` (`features/auth/schema.ts`). Email
  must be a valid format; password must be ≥ 6 characters. Errors render inline
  per field with `aria` associations.
- **Fake sign-in** — `features/auth/useLogin.ts` simulates ~900 ms of latency so
  the **button shows a loading state** (disabled + spinner), then completes.
- **Session = a cookie** — on success a token is written to the `bix_session`
  cookie (`features/auth/session.ts`). A cookie (not `localStorage`) is used so
  the **server can read it**. It survives refreshes and lasts 7 days.
- **Route protection** — `proxy.ts` at the project root guards every route:
  unauthenticated users hitting the dashboard (`/`) are redirected to `/login`,
  and already-authenticated users hitting `/login` are sent to `/`.

  > **Next.js 16 note:** the `middleware` file convention was **renamed to
  > `proxy`** in v16 (same capability). `proxy.ts` _is_ the middleware the brief
  > asks for. See `node_modules/next/dist/docs/.../proxy.md`.

- **Logout** — `components/auth/LogoutButton` clears the cookie and returns to
  `/login`.
- **No data cache for auth** — session state lives only in the cookie; the
  Next.js cache is reserved for the future transactions data layer.

### Where things live

```
app/
  (auth)/login/page.tsx          # public login route (server shell)
  page.tsx                       # dashboard at "/", protected (placeholder)
components/
  auth/                          # LoginScreen, LoginForm, BrandPanel, LogoutButton
  ui/                            # Button (+loading), Input, Field, Spinner, …
  dashboard/DashboardHome        # protected placeholder with logout
features/auth/
  schema.ts                      # zod schema
  useLogin.ts                    # fake auth + loading + redirect
  session.ts                     # cookie read/write/clear helpers
proxy.ts                         # route protection (Next 16 "middleware")
```

Server vs client: pages/layout stay **server components**; the interactive form
and chrome are **client components** marked with `"use client"`. styled-components
are SSR-rendered through `lib/registry.tsx`, so there's no flash or hydration
mismatch (verified with a production build).

## Testing

```bash
npm run test
```

Jest + React Testing Library (configured via `next/jest` in `jest.config.js`).
Coverage for the auth layer:

- **schema** — rejects invalid email and short passwords; accepts a valid email
  with a 6+ character password.
- **session helpers** — token round-trip plus cookie set / read / clear.
- **LoginForm** — renders fields and the demo disclaimer, shows validation
  errors on invalid submit, shows the button loading state, and redirects to `/`
  on a valid submit.
