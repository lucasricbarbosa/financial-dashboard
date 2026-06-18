import { z } from "zod";

/**
 * Validation rules for the login form, shared by the form (client) and any
 * future server-side check. Kept framework-agnostic so it can be unit-tested
 * in isolation from React.
 *
 * Demo auth: the rules below are the *only* gate — any well-formed email plus a
 * 6+ character password is accepted (there is no backend to verify against).
 */
export const loginSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .trim()
    .min(1, "Email is required")
    // `z.email()` is the non-deprecated v4 format check; wrapping it in a refine
    // lets us keep a distinct "required" vs "invalid" message.
    .refine((value) => z.email().safeParse(value).success, {
      message: "Enter a valid email address",
    }),
  password: z
    .string({ message: "Password is required" })
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginValues = z.infer<typeof loginSchema>;
