import type { BalancePoint, MonthlyBucket } from "@/features/transactions";

export interface ChartsSectionProps {
  /** Monthly income/expense buckets for the stacked bar chart. */
  monthly: MonthlyBucket[];
  /** Cumulative net balance per month for the trend chart. */
  balanceTrend: BalancePoint[];
}
