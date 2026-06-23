"use client";

import { useSyncExternalStore } from "react";

/** Never-changing store: mount state flips once via the snapshot, not an event. */
const emptySubscribe = () => () => {};

/**
 * `false` on the server and during hydration, `true` once running on the client.
 *
 * Recharts' `ResponsiveContainer` measures its parent on the client; rendering
 * it during SSR/static prerender (where it has no size) only logs zero-size
 * warnings and ships unused SVG. Gating the chart on this keeps the sized
 * `ChartArea` wrapper in the markup (so height is reserved, no layout shift)
 * while the chart itself mounts purely client-side.
 *
 * Implemented with `useSyncExternalStore` (server snapshot `false`, client
 * snapshot `true`) rather than a `setState`-in-effect, so it's hydration-safe
 * and free of cascading renders.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
