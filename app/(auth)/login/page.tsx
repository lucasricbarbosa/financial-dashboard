import type { Metadata } from "next";

import { LoginScreen } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your BIX Financial dashboard.",
};

export default function LoginPage() {
  return <LoginScreen />;
}
