"use client";

import { LineChart } from "lucide-react";
import { useTheme } from "styled-components";

import type { MonthlyBucket } from "@/features/transactions";

import { BalanceTrendChart } from "./BalanceTrendChart";
import { ChartTooltip } from "./ChartTooltip";
import { IncomeExpensesChart } from "./IncomeExpensesChart";
import {
  ChartCard,
  ChartHead,
  ChartSubtitle,
  ChartTitle,
  Empty,
  Grid,
  Legend,
  LegendItem,
  Swatch,
} from "./styles";
import type { ChartsSectionProps } from "./types";

export type { ChartsSectionProps } from "./types";
export { ChartTooltip };

/** "Jan 23 – Jun 23" style span from the bucket series (or a fallback). */
function periodLabel(buckets: MonthlyBucket[]): string {
  if (buckets.length === 0) return "No activity in range";
  const first = buckets[0].label;
  const last = buckets[buckets.length - 1].label;
  return first === last ? first : `${first} – ${last}`;
}

/** Shown in either chart when the filtered set yields no months. */
function NoData() {
  return (
    <Empty>
      <LineChart
        size={32}
        strokeWidth={1.6}
        aria-hidden
        style={{ opacity: 0.5 }}
      />
      <span>No data for the selected filters</span>
    </Empty>
  );
}

/**
 * The charts row: a stacked Income vs Expenses bar chart and a cumulative
 * Balance Trend area chart, both over the same monthly buckets. Data arrives
 * pre-aggregated (the shared derived data) and both charts share one period, so
 * they always describe the same slice of transactions.
 */
export function ChartsSection({ monthly, balanceTrend }: ChartsSectionProps) {
  const theme = useTheme();
  const period = periodLabel(monthly);
  const hasData = monthly.length > 0;

  return (
    <Grid aria-label="Charts">
      <ChartCard>
        <ChartHead>
          <div>
            <ChartTitle>Income vs Expenses</ChartTitle>
            <ChartSubtitle>Monthly · {period}</ChartSubtitle>
          </div>
          <Legend>
            <LegendItem>
              <Swatch $color={theme.colors.success} />
              Income
            </LegendItem>
            <LegendItem>
              <Swatch $color={theme.colors.danger} />
              Expense
            </LegendItem>
          </Legend>
        </ChartHead>
        {hasData ? <IncomeExpensesChart data={monthly} /> : <NoData />}
      </ChartCard>

      <ChartCard>
        <ChartHead>
          <div>
            <ChartTitle>Balance Trend</ChartTitle>
            <ChartSubtitle>Cumulative net · {period}</ChartSubtitle>
          </div>
          <Legend>
            <LegendItem>
              <Swatch $color={theme.colors.chart1} $line />
              Balance
            </LegendItem>
          </Legend>
        </ChartHead>
        {hasData ? <BalanceTrendChart data={balanceTrend} /> : <NoData />}
      </ChartCard>
    </Grid>
  );
}
