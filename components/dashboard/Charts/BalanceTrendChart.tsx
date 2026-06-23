"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "styled-components";

import { formatCompactCurrencyBRL } from "@/features/transactions";
import type { BalancePoint } from "@/features/transactions";

import { ChartTooltip } from "./ChartTooltip";
import { ChartArea } from "./styles";
import { useMounted } from "./useMounted";

export interface BalanceTrendChartProps {
  data: BalancePoint[];
}

const GRADIENT_ID = "balance-trend-fill";

/**
 * Cumulative net balance over time as an area/line chart. The line and its
 * gradient fill both read from `theme.chart1`, so the series adapts to the
 * active light/dark palette.
 */
export function BalanceTrendChart({ data }: BalanceTrendChartProps) {
  const theme = useTheme();
  const mounted = useMounted();

  return (
    <ChartArea>
      {mounted && (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 4, bottom: 0, left: -8 }}
          >
            <defs>
              <linearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={theme.colors.chart1}
                  stopOpacity={0.25}
                />
                <stop
                  offset="100%"
                  stopColor={theme.colors.chart1}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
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
              width={58}
              tickLine={false}
              axisLine={false}
              tick={{ fill: theme.colors.mutedForeground, fontSize: 11 }}
              tickFormatter={(value) => formatCompactCurrencyBRL(Number(value))}
            />
            <Tooltip
              cursor={{ stroke: theme.colors.border }}
              content={<ChartTooltip />}
            />
            <Area
              type="monotone"
              dataKey="balance"
              name="Balance"
              stroke={theme.colors.chart1}
              strokeWidth={2.5}
              fill={`url(#${GRADIENT_ID})`}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, fill: theme.colors.card }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </ChartArea>
  );
}
