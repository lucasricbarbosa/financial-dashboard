import type { DateBounds, FilterOptions } from "@/features/transactions";

export type FilterDimension = "accounts" | "industries" | "states";

export interface FilterBarProps {
  options: FilterOptions;
  dateBounds?: DateBounds | null;
}

export interface DateRangePickerProps {
  value: { from: number | null; to: number | null };
  onChange: (from: number | null, to: number | null) => void;
  bounds?: DateBounds | null;
}

export interface MultiSelectProps {
  dimension: FilterDimension;
  label: string;
  options: string[];
  selected: string[];
  onToggle: (dimension: FilterDimension, value: string) => void;
  searchable?: boolean;
}
