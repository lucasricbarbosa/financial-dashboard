"use client";

import { Popover } from "radix-ui";
import styled from "styled-components";

/**
 * Filter bar styling, built from theme tokens to mirror the Meridian design
 * reference. The Radix `Popover` dropdowns are styled here too, so the panels
 * compose with the design system (colors, radii, shadows) rather than shipping
 * Radix defaults.
 */

/** The bar shell — a card floating over the dashboard background. */
export const Bar = styled.section`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
`;

/** Top row: the filter controls on the left, the clear action on the right. */
export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;
`;

/** Left cluster holding the label and every control; wraps on narrow screens. */
export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;
`;

export const FilterLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding-right: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const LabelText = styled.span`
  font-size: 12.5px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.wide};
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.foreground};
`;

/* ---- Date range trigger ---- */

/**
 * The date trigger mirrors the multi-select `Trigger` so the whole bar reads as
 * one family of controls, but it sizes to its label (a formatted range) and
 * tints the icon/placeholder muted until a range is chosen.
 */
export const DateTrigger = styled(Popover.Trigger)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 11px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.card};
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.foreground : theme.colors.mutedForeground};
  transition:
    border-color 0.12s ease,
    box-shadow 0.12s ease;

  &:hover,
  &[data-state="open"] {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  svg {
    color: ${({ theme }) => theme.colors.mutedForeground};
    flex: none;
  }
`;

export const DateLabel = styled.span`
  white-space: nowrap;
`;

/* ---- Calendar popover ---- */

export const CalendarPanel = styled(Popover.Content)`
  z-index: 40;
  width: 300px;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: ${({ theme }) => theme.spacing.sm};
  transform-origin: var(--radix-popover-content-transform-origin);
  animation: fade 0.12s ease;

  @keyframes fade {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
`;

export const PresetRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

export const Preset = styled.button<{ $active: boolean }>`
  height: 28px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.primary : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.primaryForeground : theme.colors.mutedForeground};
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  transition:
    background-color 0.1s ease,
    border-color 0.1s ease,
    color 0.1s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryForeground : theme.colors.foreground};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

export const MonthLabel = styled.span`
  font-size: 13.5px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.foreground};
`;

export const NavButton = styled.button`
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.mutedForeground};
  transition:
    background-color 0.1s ease,
    color 0.1s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.muted};
    color: ${({ theme }) => theme.colors.foreground};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const WeekdayRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 4px;
`;

export const Weekday = styled.span`
  text-align: center;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  text-transform: uppercase;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacings.wide};
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
`;

/**
 * One calendar cell. The range is conveyed by tinting in-between days
 * (`$inRange`) with a muted band and filling the two endpoints (`$endpoint`)
 * with the primary color, so the selection reads at a glance.
 */
export const Day = styled.button<{
  $inRange: boolean;
  $endpoint: boolean;
  $today: boolean;
}>`
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-family: inherit;
  font-size: 12.5px;
  font-weight: ${({ theme, $endpoint }) =>
    $endpoint
      ? theme.typography.weights.semibold
      : theme.typography.weights.regular};
  cursor: pointer;
  transition:
    background-color 0.1s ease,
    color 0.1s ease;

  background: ${({ theme, $endpoint, $inRange }) =>
    $endpoint
      ? theme.colors.primary
      : $inRange
        ? theme.colors.muted
        : "transparent"};
  color: ${({ theme, $endpoint }) =>
    $endpoint ? theme.colors.primaryForeground : theme.colors.foreground};
  box-shadow: ${({ theme, $today, $endpoint }) =>
    $today && !$endpoint ? `inset 0 0 0 1px ${theme.colors.primary}` : "none"};

  &:hover:not(:disabled) {
    background: ${({ theme, $endpoint }) =>
      $endpoint ? theme.colors.primary : theme.colors.accent};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.mutedForeground};
    opacity: 0.35;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

/** Empty leading/trailing cells that pad the grid to whole weeks. */
export const DayBlank = styled.span`
  aspect-ratio: 1;
`;

export const CalendarFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.sm};
  padding-top: ${({ theme }) => theme.spacing.sm};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FooterRange = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const FooterClear = styled.button`
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.mutedForeground};
  transition: color 0.1s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.destructive};
  }

  &:focus-visible {
    outline: none;
    text-decoration: underline;
  }
`;

/* ---- Dropdown trigger ---- */

export const Trigger = styled(Popover.Trigger)`
  display: flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 11px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.card};
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.foreground};
  transition:
    border-color 0.12s ease,
    box-shadow 0.12s ease;

  &:hover,
  &[data-state="open"] {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const CountBadge = styled.span`
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryForeground};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
`;

export const Chevron = styled.span`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/* ---- Dropdown panel ---- */

export const Panel = styled(Popover.Content)`
  z-index: 40;
  min-width: 220px;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: ${({ theme }) => theme.spacing.xs};
  transform-origin: var(--radix-popover-content-transform-origin);
  animation: fade 0.12s ease;

  @keyframes fade {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
`;

export const Search = styled.input`
  width: 100%;
  height: 34px;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  padding: 0 10px;
  font-family: inherit;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-height: 264px;
  overflow-y: auto;
`;

export const Option = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 9px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13.5px;
  text-align: left;
  color: ${({ theme }) => theme.colors.foreground};
  transition: background-color 0.1s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.muted};
  }

  &:focus-visible {
    outline: none;
    background: ${({ theme }) => theme.colors.muted};
  }
`;

export const CheckBox = styled.span<{ $selected: boolean }>`
  width: 17px;
  height: 17px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1.5px solid
    ${({ theme, $selected }) =>
      $selected ? theme.colors.primary : theme.colors.borderStrong};
  background: ${({ theme, $selected }) =>
    $selected ? theme.colors.primary : "transparent"};
  color: ${({ theme }) => theme.colors.primaryForeground};
`;

export const OptionEmpty = styled.p`
  margin: 0;
  padding: 10px 9px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

/* ---- Clear all ---- */

export const ClearButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  height: 38px;
  padding: 0 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.mutedForeground};
  transition:
    color 0.12s ease,
    border-color 0.12s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.destructive};
    border-color: ${({ theme }) => theme.colors.destructive};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

/* ---- Active filter chips ---- */

export const ChipsRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;
  margin-top: 13px;
  padding-top: 13px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const ChipsLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 0 6px 0 11px;
  background: ${({ theme }) => theme.colors.muted};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  font-size: 12.5px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.foreground};
`;

export const ChipGroup = styled.span`
  color: ${({ theme }) => theme.colors.mutedForeground};
  font-size: 11px;
`;

export const ChipRemove = styled.button`
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.mutedForeground};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  transition:
    background-color 0.1s ease,
    color 0.1s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.borderStrong};
    color: ${({ theme }) => theme.colors.foreground};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;
