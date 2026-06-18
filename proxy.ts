import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { AUTH_COOKIE_NAME, isValidSessionToken } from "@/features/auth/session";

/**
 * Server-side route protection.
 *
 * Note on naming: in Next.js 16 the `middleware` file convention was renamed to
 * `proxy` (same capability, clearer name). This file is the spec's "middleware".
 *
 * Rules:
 *   - Unauthenticated request to any protected route (e.g. the dashboard at "/")
 *     → redirect to /login.
 *   - Authenticated request to /login → redirect to the dashboard ("/").
 *
 * The session is read straight from the cookie, so it survives refreshes with
 * no database. The cookie is the single source of truth — auth never touches
 * the Next.js data cache.
 */

const LOGIN_PATH = "/login";
const DASHBOARD_PATH = "/";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const isAuthenticated = isValidSessionToken(token);
  const isLoginRoute = pathname === LOGIN_PATH;

  if (!isAuthenticated && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    return NextResponse.redirect(url);
  }

  if (isAuthenticated && isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = DASHBOARD_PATH;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  /*
   * Run on every route EXCEPT:
   *   - API routes (`api/*`),
   *   - Next internals (`_next/*`),
   *   - any path containing a file extension, i.e. a static asset such as
   *     `icon.svg`, `favicon.ico`, fonts, or images (`.*\..*`).
   *
   * Excluding assets matters: otherwise an unauthenticated request for the
   * favicon/icon would itself be redirected to /login and the browser would
   * receive HTML instead of the image, so the favicon never loads.
   */
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
