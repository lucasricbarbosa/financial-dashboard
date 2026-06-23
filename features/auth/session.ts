export const AUTH_COOKIE_NAME = "bix_session";

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type SessionPayload = {
  email: string;
  iat: number;
};

export function createSessionToken(email: string): string {
  const payload: SessionPayload = { email, iat: Date.now() };
  return encodeBase64(JSON.stringify(payload));
}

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

export function isValidSessionToken(token: string | undefined): boolean {
  return Boolean(token) && parseSessionToken(token as string) !== null;
}
export function persistSession(token: string): void {
  if (typeof document === "undefined") return;
  document.cookie = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${SESSION_MAX_AGE_SECONDS}`,
    "SameSite=Lax",
  ].join("; ");
}

export function clearSession(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function readSessionToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${AUTH_COOKIE_NAME}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(AUTH_COOKIE_NAME.length + 1));
}

function encodeBase64(value: string): string {
  if (typeof btoa === "function") return btoa(value);
  return Buffer.from(value, "utf-8").toString("base64");
}

function decodeBase64(value: string): string {
  if (typeof atob === "function") return atob(value);
  return Buffer.from(value, "base64").toString("utf-8");
}
