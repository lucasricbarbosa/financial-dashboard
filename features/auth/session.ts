/**
 * Cookie-based session helpers — the whole "no database" auth story.
 *
 * The session lives in a single cookie so it can be read in three places:
 *   - the browser (this module's client helpers),
 *   - `proxy.ts` on the server (via `request.cookies`), for route protection,
 *   - any future server component, via `next/headers` `cookies()`.
 *
 * This file is intentionally free of browser globals at module scope so it can
 * be imported from the Node-runtime proxy. The DOM is only touched *inside* the
 * client helpers, which the proxy never calls.
 */

/** Cookie name holding the demo session token. */
export const AUTH_COOKIE_NAME = "bix_session";

/** Session lifetime: 7 days, matching the cookie's Max-Age. */
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type SessionPayload = {
  email: string;
  /** Issued-at, epoch ms. */
  iat: number;
};

/**
 * Builds an opaque-ish demo token. This is NOT secure and is not meant to be —
 * there is no backend to sign or verify it. It only carries enough to greet the
 * user and prove "a login happened". A real app would store a signed JWT or an
 * opaque server-side session id here.
 */
export function createSessionToken(email: string): string {
  const payload: SessionPayload = { email, iat: Date.now() };
  return encodeBase64(JSON.stringify(payload));
}

/** Parses a token back into its payload, or `null` if it's malformed. */
export function parseSessionToken(token: string): SessionPayload | null {
  try {
    const json = decodeBase64(token);
    const data = JSON.parse(json) as Partial<SessionPayload>;
    if (typeof data.email === "string" && typeof data.iat === "number") {
      return { email: data.email, iat: data.iat };
    }
    return null;
  } catch {
    return null;
  }
}

/** True when a cookie value represents a structurally valid session. */
export function isValidSessionToken(token: string | undefined): boolean {
  return Boolean(token) && parseSessionToken(token as string) !== null;
}

/* ------------------------------------------------------------------ *
 * Client-side helpers (browser only). Guarded so importing the module
 * on the server is harmless.
 * ------------------------------------------------------------------ */

/** Writes the session cookie. Path=/ so the proxy sees it on every route. */
export function persistSession(token: string): void {
  if (typeof document === "undefined") return;
  document.cookie = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${SESSION_MAX_AGE_SECONDS}`,
    "SameSite=Lax",
  ].join("; ");
}

/** Removes the session cookie (logout). */
export function clearSession(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/** Reads the raw session token from `document.cookie`, or `null` if absent. */
export function readSessionToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${AUTH_COOKIE_NAME}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(AUTH_COOKIE_NAME.length + 1));
}

/* ------------------------------------------------------------------ *
 * Base64 that works in both the browser (btoa/atob) and Node (Buffer),
 * so the token helpers are isomorphic and testable under jsdom.
 * ------------------------------------------------------------------ */

function encodeBase64(value: string): string {
  if (typeof btoa === "function") return btoa(value);
  return Buffer.from(value, "utf-8").toString("base64");
}

function decodeBase64(value: string): string {
  if (typeof atob === "function") return atob(value);
  return Buffer.from(value, "base64").toString("utf-8");
}
