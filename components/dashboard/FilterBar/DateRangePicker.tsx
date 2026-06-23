"use client";

import { useMemo, useState } from "react";

import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Popover } from "radix-ui";

import {
  endOfDay,
  formatTransactionDate,
  startOfDay,
} from "@/features/transactions";

import {
  CalendarFooter,
  CalendarHeader,
  CalendarPanel,
  DateLabel,
  DateTrigger,
  Day,
  DayBlank,
  DaysGrid,
  FooterClear,
  FooterRange,
  MonthLabel,
  NavButton,
  Preset,
  PresetRow,
  Weekday,
  WeekdayRow,
} from "./styles";
import type { DateRangePickerProps } from "./types";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const monthDayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function firstOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1);
}

function monthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

function sameDay(a: Date, b: Date): boolean {
  return startOfDay(a) === startOfDay(b);
}

function buildMonthGrid(view: Date): (Date | null)[] {
  const year = view.getFullYear();
  const month = view.getMonth();
  const leading = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leading; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  return cells;
}

function formatRangeLabel(from: number | null, to: number | null): string {
  if (from !== null && to !== null) {
    const f = new Date(from);
    const t = new Date(to);
    if (f.getFullYear() === t.getFullYear()) {
      return `${monthDayFormatter.format(f)} – ${monthDayFormatter.format(t)}, ${t.getFullYear()}`;
    }
    return `${formatTransactionDate(from)} – ${formatTransactionDate(to)}`;
  }
  if (from !== null) return `From ${formatTransactionDate(from)}`;
  if (to !== null) return `Until ${formatTransactionDate(to)}`;
  return "Any date";
}

type Draft = { from: Date | null; to: Date | null };
export function DateRangePicker({
  value,
  onChange,
  bounds,
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>({ from: null, to: null });
  const [hovered, setHovered] = useState<Date | null>(null);
  const [view, setView] = useState<Date>(() => initialView(value, bounds));

  const isActive = value.from !== null || value.to !== null;

  function handleOpenChange(next: boolean) {
    if (next) {
      setDraft({
        from: value.from !== null ? new Date(value.from) : null,
        to: value.to !== null ? new Date(value.to) : null,
      });
      setHovered(null);
      setView(initialView(value, bounds));
    }
    setOpen(next);
  }

  function commit(from: Date, to: Date) {
    onChange(startOfDay(from), endOfDay(to));
    setOpen(false);
  }

  function handleDayClick(day: Date) {
    if (draft.from === null || draft.to !== null) {
      setDraft({ from: day, to: null });
      return;
    }
    const [from, to] = day < draft.from ? [day, draft.from] : [draft.from, day];
    setDraft({ from, to });
    commit(from, to);
  }

  function handlePreset(preset: RangePreset) {
    onChange(startOfDay(preset.from), endOfDay(preset.to));
    setOpen(false);
  }

  function handleClear() {
    onChange(null, null);
    setDraft({ from: null, to: null });
    setOpen(false);
  }

  const presets = useMemo(() => buildPresets(bounds), [bounds]);
  const cells = useMemo(() => buildMonthGrid(view), [view]);

  const { rangeStart, rangeEnd } = useMemo(() => {
    let start = draft.from;
    let end = draft.to;
    if (start && !end && hovered) {
      [start, end] = hovered < start ? [hovered, start] : [start, hovered];
    }
    return { rangeStart: start, rangeEnd: end };
  }, [draft, hovered]);

  const minMonth = bounds ? monthIndex(new Date(bounds.min)) : -Infinity;
  const maxMonth = bounds ? monthIndex(new Date(bounds.max)) : Infinity;
  const viewMonth = monthIndex(view);
  const today = new Date();

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <DateTrigger $active={isActive} aria-label="Select date range">
        <Calendar size={15} aria-hidden />
        <DateLabel>{formatRangeLabel(value.from, value.to)}</DateLabel>
      </DateTrigger>

      <Popover.Portal>
        <CalendarPanel align="start" sideOffset={6} aria-label="Date range">
          {presets.length > 0 && (
            <PresetRow>
              {presets.map((preset) => (
                <Preset
                  key={preset.label}
                  type="button"
                  $active={isPresetActive(preset, value)}
                  onClick={() => handlePreset(preset)}
                >
                  {preset.label}
                </Preset>
              ))}
            </PresetRow>
          )}

          <CalendarHeader>
            <NavButton
              type="button"
              aria-label="Previous month"
              disabled={viewMonth <= minMonth}
              onClick={() => setView((v) => addMonths(v, -1))}
            >
              <ChevronLeft size={16} aria-hidden />
            </NavButton>
            <MonthLabel>{monthYearFormatter.format(view)}</MonthLabel>
            <NavButton
              type="button"
              aria-label="Next month"
              disabled={viewMonth >= maxMonth}
              onClick={() => setView((v) => addMonths(v, 1))}
            >
              <ChevronRight size={16} aria-hidden />
            </NavButton>
          </CalendarHeader>

          <WeekdayRow aria-hidden>
            {WEEKDAYS.map((day) => (
              <Weekday key={day}>{day}</Weekday>
            ))}
          </WeekdayRow>

          <DaysGrid role="grid">
            {cells.map((day, index) => {
              if (!day) return <DayBlank key={`blank-${index}`} aria-hidden />;

              const disabled =
                !!bounds &&
                (startOfDay(day) < startOfDay(new Date(bounds.min)) ||
                  startOfDay(day) > startOfDay(new Date(bounds.max)));

              const isStart = rangeStart ? sameDay(day, rangeStart) : false;
              const isEnd = rangeEnd ? sameDay(day, rangeEnd) : false;
              const endpoint = isStart || isEnd;
              const inRange =
                !endpoint &&
                !!rangeStart &&
                !!rangeEnd &&
                startOfDay(day) > startOfDay(rangeStart) &&
                startOfDay(day) < startOfDay(rangeEnd);

              return (
                <Day
                  key={startOfDay(day)}
                  type="button"
                  disabled={disabled}
                  $endpoint={endpoint}
                  $inRange={inRange}
                  $today={sameDay(day, today)}
                  aria-label={fullDateFormatter.format(day)}
                  aria-pressed={endpoint}
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {day.getDate()}
                </Day>
              );
            })}
          </DaysGrid>

          <CalendarFooter>
            <FooterRange>{formatRangeLabel(value.from, value.to)}</FooterRange>
            {isActive && (
              <FooterClear type="button" onClick={handleClear}>
                Clear
              </FooterClear>
            )}
          </CalendarFooter>
        </CalendarPanel>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ------------------------------------------------------------------ *
 * Presets — quick ranges anchored to the dataset's latest date so each one
 * lands on real rows (the data ends in 2023, not "today").
 * ------------------------------------------------------------------ */

type RangePreset = { label: string; from: Date; to: Date };

function buildPresets(bounds: DateRangePickerProps["bounds"]): RangePreset[] {
  if (!bounds) return [];

  const max = new Date(bounds.max);
  const minDayStart = startOfDay(new Date(bounds.min));
  const clamp = (date: Date) =>
    new Date(Math.max(startOfDay(date), minDayStart));
  const daysBefore = (count: number) => {
    const date = new Date(max);
    date.setDate(date.getDate() - count);
    return clamp(date);
  };

  return [
    { label: "7 days", from: daysBefore(6), to: max },
    { label: "30 days", from: daysBefore(29), to: max },
    { label: "90 days", from: daysBefore(89), to: max },
    { label: "YTD", from: clamp(new Date(max.getFullYear(), 0, 1)), to: max },
  ];
}

function isPresetActive(
  preset: RangePreset,
  value: DateRangePickerProps["value"],
): boolean {
  return (
    value.from === startOfDay(preset.from) && value.to === endOfDay(preset.to)
  );
}

/** The month the calendar should open on: the selection, else the data's end. */
function initialView(
  value: DateRangePickerProps["value"],
  bounds: DateRangePickerProps["bounds"],
): Date {
  const anchor = value.to ?? value.from ?? bounds?.max ?? Date.now();
  return firstOfMonth(new Date(anchor));
}
