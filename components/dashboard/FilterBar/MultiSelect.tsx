"use client";

import { useMemo, useState } from "react";

import { Check, ChevronDown } from "lucide-react";
import { Popover } from "radix-ui";

import {
  CheckBox,
  Chevron,
  CountBadge,
  Option,
  OptionEmpty,
  OptionList,
  Panel,
  Search,
  Trigger,
} from "./styles";
import type { MultiSelectProps } from "./types";

/**
 * A single multi-select filter dropdown: a trigger button (label + count badge)
 * opening a Radix `Popover` with a checkbox list. Selecting values toggles them
 * in the global filter store; the popover stays open so several can be picked at
 * once. When `searchable`, a search box filters the list — needed for the ~103
 * accounts, skipped for the short industry/state lists.
 */
export function MultiSelect({
  dimension,
  label,
  options,
  selected,
  onToggle,
  searchable = false,
}: MultiSelectProps) {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    if (!searchable || query.trim() === "") return options;
    const needle = query.trim().toLowerCase();
    return options.filter((option) => option.toLowerCase().includes(needle));
  }, [options, query, searchable]);

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  return (
    <Popover.Root onOpenChange={(open) => !open && setQuery("")}>
      <Trigger aria-label={`Filter by ${label.toLowerCase()}`}>
        <span>{label}</span>
        {selected.length > 0 && <CountBadge>{selected.length}</CountBadge>}
        <Chevron>
          <ChevronDown size={13} aria-hidden />
        </Chevron>
      </Trigger>

      <Popover.Portal>
        <Panel align="start" sideOffset={6}>
          {searchable && (
            <Search
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${label.toLowerCase()}…`}
              aria-label={`Search ${label.toLowerCase()}`}
            />
          )}

          {visible.length === 0 ? (
            <OptionEmpty>No matches</OptionEmpty>
          ) : (
            <OptionList role="listbox" aria-multiselectable aria-label={label}>
              {visible.map((option) => {
                const isSelected = selectedSet.has(option);
                return (
                  <Option
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    $selected={isSelected}
                    onClick={() => onToggle(dimension, option)}
                  >
                    <CheckBox $selected={isSelected} aria-hidden>
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </CheckBox>
                    <span>{option}</span>
                  </Option>
                );
              })}
            </OptionList>
          )}
        </Panel>
      </Popover.Portal>
    </Popover.Root>
  );
}
