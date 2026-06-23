import { DashboardHome } from "@/components/dashboard";
import { getTransactions } from "@/features/transactions/data";

export default async function Home() {
  const transactions = await getTransactions();
  return <DashboardHome transactions={transactions} />;
}
