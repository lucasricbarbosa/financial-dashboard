import { loginSchema } from "../schema";

describe("loginSchema", () => {
  it("rejects an invalid email format", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "validpass",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const emailIssue = result.error.issues.find((i) =>
        i.path.includes("email"),
      );
      expect(emailIssue?.message).toBe("Enter a valid email address");
    }
  });

  it("rejects an empty email as required", () => {
    const result = loginSchema.safeParse({ email: "", password: "validpass" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const emailIssue = result.error.issues.find((i) =>
        i.path.includes("email"),
      );
      expect(emailIssue?.message).toBe("Email is required");
    }
  });

  it("rejects a password shorter than 6 characters", () => {
    const result = loginSchema.safeParse({
      email: "user@company.com",
      password: "12345",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const passwordIssue = result.error.issues.find((i) =>
        i.path.includes("password"),
      );
      expect(passwordIssue?.message).toBe(
        "Password must be at least 6 characters",
      );
    }
  });

  it("accepts a valid email and a 6+ character password", () => {
    const result = loginSchema.safeParse({
      email: "user@company.com",
      password: "123456",
    });
    expect(result.success).toBe(true);
  });

  it("trims surrounding whitespace from the email", () => {
    const result = loginSchema.safeParse({
      email: "  user@company.com  ",
      password: "123456",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("user@company.com");
    }
  });
});
