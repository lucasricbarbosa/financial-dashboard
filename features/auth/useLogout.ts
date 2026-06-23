"use client";

import { useCallback } from "react";

import { useRouter } from "next/navigation";

import { useToast } from "@/components";

import { clearSession } from "./session";

/**
 * The single logout side effect, shared by every "sign out" control (the header
 * button and the dashboard sidebar). Clears the session cookie, then sends the
 * user to /login.
 *
 * `router.refresh()` re-runs the proxy with the cookie gone, so any protected
 * route bounces back to login as expected — the cookie is the only source of
 * truth, no database to clear.
 */
export function useLogout(): () => void {
  const router = useRouter();
  const { toast } = useToast();

  return useCallback(() => {
    clearSession();
    toast.info("Signed out", {
      description: "Your session has ended. See you soon.",
    });
    router.replace("/login");
    router.refresh();
  }, [router, toast]);
}
