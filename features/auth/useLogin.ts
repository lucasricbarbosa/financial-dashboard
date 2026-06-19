"use client";

import { useCallback, useState } from "react";

import { useRouter } from "next/navigation";

import { useToast } from "@/components";

import { loginSchema } from "./schema";
import type { LoginValues } from "./schema";
import { createSessionToken, persistSession } from "./session";

/** Where to land after a successful login. The dashboard stays at "/". */
const POST_LOGIN_PATH = "/";

/** Simulated network latency so the button's loading state is observable. */
const FAKE_LATENCY_MS = 900;

type UseLoginResult = {
  /** Validates, fakes a login, persists the session cookie, and redirects. */
  login: (values: LoginValues) => Promise<void>;
  /** True while the fake request is in flight (drives the button spinner). */
  isPending: boolean;
  /** A non-field error to surface in the form (cleared on each attempt). */
  error: string | null;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Encapsulates the login side effects so the form component stays purely
 * presentational. There is no real backend: a valid email + 6-char password
 * (already enforced by `loginSchema`) always succeeds.
 *
 * Note: session state lives in a cookie, never in the Next.js data cache —
 * caching belongs to the (future) transactions layer, not to auth.
 */
export function useLogin(): UseLoginResult {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (values: LoginValues) => {
      setIsPending(true);
      setError(null);
      try {
        // Re-validate defensively; the form already guards via zodResolver.
        const parsed = loginSchema.safeParse(values);
        if (!parsed.success) {
          setError("Please check your credentials and try again.");
          return;
        }

        await delay(FAKE_LATENCY_MS);

        persistSession(createSessionToken(parsed.data.email));

        // Fired before navigating — the ToastProvider lives in the root layout,
        // so the toast survives the transition and greets the user on arrival.
        toast.success("Welcome back", {
          description: "You're signed in to your dashboard.",
        });

        // `replace` so login isn't in the history stack; `refresh` re-runs the
        // proxy/server components with the new cookie in place.
        router.replace(POST_LOGIN_PATH);
        router.refresh();
      } catch {
        setError("Something went wrong. Please try again.");
      } finally {
        // Keep the button disabled through the navigation transition; only flip
        // back if we stayed on the page (i.e. an error path above).
        setIsPending(false);
      }
    },
    [router, toast],
  );

  return { login, isPending, error };
}
