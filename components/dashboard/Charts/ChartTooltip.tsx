"use client";

import { formatCurrencyBRL } from "@/features/transactions";

import {
  TooltipBox,
  TooltipDot,
  TooltipLabel,
  TooltipRow,
  TooltipValue,
} from "./styles";

/** One series' entry, as Recharts hands it to a custom tooltip. */
interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
}

export interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: TooltipPayloadItem[];
}

/**
 * Themed replacement for Recharts' default tooltip: a card-surface popover with
 * a colour dot per series and BRL-formatted values. Colours come straight from
 * each series' `color` (which we feed from `theme.chart*`), so it tracks the
 * active light/dark palette.
 */
export function ChartTooltip({ active, label, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <TooltipBox role="tooltip">
      {label !== undefined && <TooltipLabel>{label}</TooltipLabel>}
      {payload.map((item) => (
        <TooltipRow key={item.dataKey ?? item.name}>
          <TooltipDot $color={item.color ?? "currentColor"} />
          <span>{item.name}</span>
          <TooltipValue>
            {formatCurrencyBRL(Number(item.value ?? 0))}
          </TooltipValue>
        </TooltipRow>
      ))}
    </TooltipBox>
  );
}
