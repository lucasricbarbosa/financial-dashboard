"use client";

import { useRouter } from "next/navigation";

import { LogOut } from "lucide-react";

import { Button, useToast } from "@/components";
import type { ButtonProps } from "@/components";
import { clearSession } from "@/features/auth";

type LogoutButtonProps = Omit<ButtonProps, "onClick" | "loading">;

/**
 * Clears the session cookie and returns the user to /login. `router.refresh()`
 * re-runs the proxy with the cookie gone, so any protected route bounces back
 * to login as expected.
 */
export function LogoutButton({
  variant = "secondary",
  children = "Logout",
  ...rest
}: LogoutButtonProps) {
  const router = useRouter();
  const { toast } = useToast();

  function handleLogout() {
    clearSession();
    toast.info("Signed out", {
      description: "Your session has ended. See you soon.",
    });
    router.replace("/login");
    router.refresh();
  }

  return (
    <Button variant={variant} onClick={handleLogout} {...rest}>
      <LogOut size={16} aria-hidden />
      {children}
    </Button>
  );
}
