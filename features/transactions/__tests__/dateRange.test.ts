import {
  deriveDateBounds,
  endOfDay,
  fromDateInputEnd,
  fromDateInputStart,
  startOfDay,
  toDateInputValue,
} from "../dateRange";

describe("dateRange conversions", () => {
  it("treats a blank input as an open (null) bound", () => {
    expect(fromDateInputStart("")).toBeNull();
    expect(fromDateInputEnd("")).toBeNull();
    expect(toDateInputValue(null)).toBe("");
  });

  it("rejects malformed input values", () => {
    expect(fromDateInputStart("2023/01/15")).toBeNull();
    expect(fromDateInputStart("not-a-date")).toBeNull();
    expect(fromDateInputStart("2023-13-40")).toBeNull();
  });

  it("snaps the lower bound to the start of the local day", () => {
    const start = fromDateInputStart("2023-01-15");
    const d = new Date(start as number);
    expect(d.getFullYear()).toBe(2023);
    expect(d.getMonth()).toBe(0);
    expect(d.getDate()).toBe(15);
    expect(d.getHours()).toBe(0);
    expect(d.getMinutes()).toBe(0);
    expect(d.getSeconds()).toBe(0);
    expect(d.getMilliseconds()).toBe(0);
  });

  it("snaps the upper bound to the end of the local day (inclusive)", () => {
    const end = fromDateInputEnd("2023-01-15");
    const d = new Date(end as number);
    expect(d.getDate()).toBe(15);
    expect(d.getHours()).toBe(23);
    expect(d.getMinutes()).toBe(59);
    expect(d.getSeconds()).toBe(59);
    expect(d.getMilliseconds()).toBe(999);
  });

  it("keeps the end of a day strictly after its start (~one full day apart)", () => {
    const start = fromDateInputStart("2023-01-15") as number;
    const end = fromDateInputEnd("2023-01-15") as number;
    expect(end).toBeGreaterThan(start);
    expect(end - start).toBe(24 * 60 * 60 * 1000 - 1);
  });

  it("round-trips a start bound back to the same input value", () => {
    expect(toDateInputValue(fromDateInputStart("2023-11-30"))).toBe(
      "2023-11-30",
    );
    expect(toDateInputValue(fromDateInputEnd("2023-11-30"))).toBe("2023-11-30");
  });

  it("snaps a Date to the start/end of its local day (matching the input parsers)", () => {
    const noon = new Date(2023, 0, 15, 12, 34, 56, 789);
    expect(startOfDay(noon)).toBe(fromDateInputStart("2023-01-15"));
    expect(endOfDay(noon)).toBe(fromDateInputEnd("2023-01-15"));
  });
});

describe("deriveDateBounds", () => {
  it("returns null for an empty dataset", () => {
    expect(deriveDateBounds([])).toBeNull();
  });

  it("finds the earliest and latest date in a single pass", () => {
    const rows = [{ date: 300 }, { date: 100 }, { date: 200 }];
    expect(deriveDateBounds(rows)).toEqual({ min: 100, max: 300 });
  });

  it("handles a single row (min === max)", () => {
    expect(deriveDateBounds([{ date: 42 }])).toEqual({ min: 42, max: 42 });
  });
});
