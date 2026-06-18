import {
  AUTH_COOKIE_NAME,
  clearSession,
  createSessionToken,
  isValidSessionToken,
  parseSessionToken,
  persistSession,
  readSessionToken,
} from "../session";

describe("session token helpers", () => {
  it("round-trips a token through create/parse", () => {
    const token = createSessionToken("user@company.com");
    const payload = parseSessionToken(token);
    expect(payload?.email).toBe("user@company.com");
    expect(typeof payload?.iat).toBe("number");
  });

  it("treats a structurally valid token as valid", () => {
    const token = createSessionToken("user@company.com");
    expect(isValidSessionToken(token)).toBe(true);
  });

  it("treats malformed or missing tokens as invalid", () => {
    expect(isValidSessionToken(undefined)).toBe(false);
    expect(isValidSessionToken("")).toBe(false);
    expect(isValidSessionToken("garbage")).toBe(false);
    expect(parseSessionToken("garbage")).toBeNull();
  });
});

describe("session cookie helpers", () => {
  afterEach(() => {
    clearSession();
  });

  it("persists a token to the cookie and reads it back", () => {
    const token = createSessionToken("user@company.com");
    persistSession(token);

    expect(document.cookie).toContain(`${AUTH_COOKIE_NAME}=`);
    expect(readSessionToken()).toBe(token);
  });

  it("clears the cookie on logout", () => {
    persistSession(createSessionToken("user@company.com"));
    expect(readSessionToken()).not.toBeNull();

    clearSession();
    expect(readSessionToken()).toBeNull();
  });

  it("returns null when no session cookie is set", () => {
    clearSession();
    expect(readSessionToken()).toBeNull();
  });
});
