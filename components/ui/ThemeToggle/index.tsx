"use client";

import { useSyncExternalStore } from "react";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/styles";
import type { ColorScheme } from "@/styles";

import { ToggleItem, ToggleRoot } from "./styles";

/** No external store to watch — we only need server (false) vs client (true). */
const noopSubscribe = () => () => {};

/**
 * Light/dark switcher. Until mounted we render with no selection (`value=""`),
 * which matches the server markup and avoids a hydration mismatch even when the
 * pre-paint script has already applied dark mode. After mount the real scheme
 * drives the selected item.
 */
export function ThemeToggle() {
  const { scheme, setScheme } = useTheme();
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  return (
    <ToggleRoot
      aria-label="Color theme"
      value={mounted ? scheme : ""}
      onValueChange={(value) => setScheme(value as ColorScheme)}
      loop
    >
      <ToggleItem value="light" aria-label="Light">
        <Sun />
      </ToggleItem>
      <ToggleItem value="dark" aria-label="Dark">
        <Moon />
      </ToggleItem>
    </ToggleRoot>
  );
}
