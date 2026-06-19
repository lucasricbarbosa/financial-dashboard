import { getPageWindow } from "../range";

describe("getPageWindow", () => {
  it("returns all pages when there are fewer than the window size", () => {
    expect(getPageWindow(1, 1)).toEqual([1]);
    expect(getPageWindow(1, 2)).toEqual([1, 2]);
    expect(getPageWindow(2, 2)).toEqual([1, 2]);
  });

  it("keeps three numbers and clamps the window at the start", () => {
    expect(getPageWindow(1, 10)).toEqual([1, 2, 3]);
    expect(getPageWindow(2, 10)).toEqual([1, 2, 3]);
  });

  it("centers the window on the current page in the middle", () => {
    expect(getPageWindow(5, 10)).toEqual([4, 5, 6]);
  });

  it("keeps three numbers and clamps the window at the end", () => {
    expect(getPageWindow(9, 10)).toEqual([8, 9, 10]);
    expect(getPageWindow(10, 10)).toEqual([8, 9, 10]);
  });

  it("always includes the current page", () => {
    for (let page = 1; page <= 10; page += 1) {
      expect(getPageWindow(page, 10)).toContain(page);
    }
  });
});
