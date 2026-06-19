import { DashboardHome } from "@/components/dashboard";
import { getTransactions } from "@/features/transactions/data";

/**
 * The dashboard lives at "/" and is protected by `proxy.ts` — unauthenticated
 * visitors are redirected to /login before this renders. This thin server shell
 * loads + parses the dataset once (memoized) and hands it to the client
 * `DashboardHome` subtree, which owns the interactive table and pagination.
 */
export default async function Home() {
  const transactions = await getTransactions();
  return <DashboardHome transactions={transactions} />;
}
