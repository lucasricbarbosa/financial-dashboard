import { DashboardHome } from "@/components/dashboard/DashboardHome";

/**
 * The dashboard lives at "/" and is protected by `proxy.ts` — unauthenticated
 * visitors are redirected to /login before this renders. Kept a thin server
 * shell; the interactive chrome lives in the `DashboardHome` client subtree.
 */
export default function Home() {
  return <DashboardHome />;
}
