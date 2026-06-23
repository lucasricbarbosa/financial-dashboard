"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "styled-components";

import { formatCompactCurrencyBRL } from "@/features/transactions";
import type { MonthlyBucket } from "@/features/transactions";

import { ChartTooltip } from "./ChartTooltip";
import { ChartArea } from "./styles";
import { useMounted } from "./useMounted";

export interface IncomeExpensesChartProps {
  data: MonthlyBucket[];
}

/**
 * Monthly Income vs Expenses as a stacked bar chart. Income (success/green) and
 * Expense (danger/red) stack per month so each bar reads as the month's gross
 * activity. All colours come from theme tokens (CSS variables), so the chart
 * re-themes with light/dark automatically.
 */
export function IncomeExpensesChart({ data }: IncomeExpensesChartProps) {
  const theme = useTheme();
  const mounted = useMounted();

  return (
    <ChartArea>
      {mounted && (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 4, right: 4, bottom: 0, left: -8 }}
            barGap={2}
          >
            <CartesianGrid
              vertical={false}
              stroke={theme.colors.border}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              minTickGap={8}
              tick={{ fill: theme.colors.mutedForeground, fontSize: 11 }}
            />
            <YAxis
              width={72}
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme.colors.mutedForeground, fontSize: 11 }}
              tickFormatter={(value) => formatCompactCurrencyBRL(Number(value))}
            />
            <Tooltip
              cursor={{ fill: theme.colors.muted, opacity: 0.5 }}
              content={<ChartTooltip />}
            />
            <Bar
              dataKey="income"
              name="Income"
              stackId="totals"
              fill={theme.colors.success}
              maxBarSize={44}
            />
            <Bar
              dataKey="expense"
              name="Expense"
              stackId="totals"
              fill={theme.colors.danger}
              radius={[4, 4, 0, 0]}
              maxBarSize={44}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartArea>
  );
}
