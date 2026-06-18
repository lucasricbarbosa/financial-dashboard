import type { Metadata } from "next";

import { LoginScreen } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your BIX Financial dashboard.",
};

/**
 * Public login route. The page itself stays a server component (a thin shell);
 * the interactive form lives in the `LoginScreen` client subtree. Route
 * protection (redirecting authed users away) is handled in `proxy.ts`.
 */
export default function LoginPage() {
  return <LoginScreen />;
}
