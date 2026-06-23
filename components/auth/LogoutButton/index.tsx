"use client";

import { LogOut } from "lucide-react";

import { Button } from "@/components";
import type { ButtonProps } from "@/components";
import { useLogout } from "@/features/auth";

type LogoutButtonProps = Omit<ButtonProps, "onClick" | "loading">;

/**
 * Clears the session and returns the user to /login, reusing the shared
 * `useLogout` flow (the same one the dashboard sidebar uses).
 */
export function LogoutButton({
  variant = "secondary",
  children = "Logout",
  ...rest
}: LogoutButtonProps) {
  const logout = useLogout();

  return (
    <Button variant={variant} onClick={logout} {...rest}>
      <LogOut size={16} aria-hidden />
      {children}
    </Button>
  );
}
