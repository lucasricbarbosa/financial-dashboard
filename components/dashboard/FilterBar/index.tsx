"use client";

import { useMemo } from "react";

import { Filter, X } from "lucide-react";

import { useFilters } from "@/features/transactions";

import { DateRangePicker } from "./DateRangePicker";
import { MultiSelect } from "./MultiSelect";
import {
  Bar,
  Chip,
  ChipGroup,
  ChipRemove,
  ChipsLabel,
  ChipsRow,
  ClearButton,
  Controls,
  FilterLabel,
  LabelText,
  Row,
} from "./styles";
import type { FilterBarProps, FilterDimension } from "./types";

/** Singular labels for the active-filter chips, keyed by dimension. */
const DIMENSION_LABEL: Record<FilterDimension, string> = {
  accounts: "Account",
  industries: "Industry",
  states: "State",
};

/**
 * The global filter bar — the single control surface that drives every widget
 * on the dashboard. It reads from and writes to the shared filter store
 * (`useFilters`), so changing any control re-runs the derivation pipeline once
 * and the summary cards, both charts, and the transactions table all update
 * together (and the table snaps back to page 1).
 *
 * Visual reference: the Meridian "Filters" bar — a label, a calendar
 * date-range picker, three multi-select dropdowns (accounts searchable),
 * removable chips for the active categorical selections, and a clear-all action.
 */
export function FilterBar({ options, dateBounds }: FilterBarProps) {
  const {
    filters,
    activeCount,
    setDateRange,
    toggleFilterValue,
    removeFilterValue,
    clearAllFilters,
  } = useFilters();

  const chips = useMemo(() => {
    const dimensions: FilterDimension[] = ["accounts", "industries", "states"];
    return dimensions.flatMap((dimension) =>
      filters[dimension].map((value) => ({ dimension, value })),
    );
  }, [filters]);

  return (
    <Bar aria-label="Filters">
      <Row>
        <Controls>
          <FilterLabel>
            <Filter size={16} aria-hidden />
            <LabelText>Filters</LabelText>
          </FilterLabel>

          <DateRangePicker
            value={{ from: filters.dateFrom, to: filters.dateTo }}
            onChange={setDateRange}
            bounds={dateBounds}
          />

          <MultiSelect
            dimension="accounts"
            label="Account"
            options={options.accounts}
            selected={filters.accounts}
            onToggle={toggleFilterValue}
            searchable
          />
          <MultiSelect
            dimension="industries"
            label="Industry"
            options={options.industries}
            selected={filters.industries}
            onToggle={toggleFilterValue}
          />
          <MultiSelect
            dimension="states"
            label="State"
            options={options.states}
            selected={filters.states}
            onToggle={toggleFilterValue}
          />
        </Controls>

        {activeCount > 0 && (
          <ClearButton type="button" onClick={clearAllFilters}>
            <X size={14} aria-hidden />
            <span>Clear ({activeCount})</span>
          </ClearButton>
        )}
      </Row>

      {chips.length > 0 && (
        <ChipsRow>
          <ChipsLabel>Active:</ChipsLabel>
          {chips.map(({ dimension, value }) => (
            <Chip key={`${dimension}:${value}`}>
              <ChipGroup>{DIMENSION_LABEL[dimension]}</ChipGroup>
              <span>{value}</span>
              <ChipRemove
                type="button"
                aria-label={`Remove ${DIMENSION_LABEL[dimension]} filter ${value}`}
                onClick={() => removeFilterValue(dimension, value)}
              >
                <X size={11} strokeWidth={2.6} aria-hidden />
              </ChipRemove>
            </Chip>
          ))}
        </ChipsRow>
      )}
    </Bar>
  );
}
