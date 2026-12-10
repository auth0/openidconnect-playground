import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  getTrapTarget,
  MOBILE_MENU_MEDIA_QUERY,
} from "../src/features/common/components/mobile-header/mobile-header.utils";

describe("getTrapTarget", () => {
  it("moves focus to the next element on Tab", () => {
    expect(getTrapTarget(0, 3, false)).toBe(1);
    expect(getTrapTarget(1, 3, false)).toBe(2);
  });

  it("moves focus to the previous element on Shift+Tab", () => {
    expect(getTrapTarget(2, 3, true)).toBe(1);
  });

  it("wraps from the last element to the first on Tab", () => {
    expect(getTrapTarget(2, 3, false)).toBe(0);
  });

  it("wraps from the first element to the last on Shift+Tab", () => {
    expect(getTrapTarget(0, 3, true)).toBe(2);
  });

  it("keeps focus on the only element", () => {
    expect(getTrapTarget(0, 1, false)).toBe(0);
    expect(getTrapTarget(0, 1, true)).toBe(0);
  });

  it("sends focus to the first element when focus is outside the panel", () => {
    expect(getTrapTarget(-1, 3, false)).toBe(0);
    expect(getTrapTarget(-1, 3, true)).toBe(2);
  });

  it("does nothing when there is nothing to focus", () => {
    expect(getTrapTarget(-1, 0, false)).toBeNull();
  });
});

describe("MOBILE_MENU_MEDIA_QUERY", () => {
  it("matches the $breakpoint-dimension-sm variable the SCSS uses", () => {
    const variables = readFileSync(
      new URL("../src/libs/theme/styles/_variables.scss", import.meta.url),
      "utf8"
    );
    const match = variables.match(
      /\$breakpoint-dimension-sm:\s*["']only screen and \(min-width:\s*(\d+)px\)["']/
    );

    expect(match, "$breakpoint-dimension-sm was not found in _variables.scss").not.toBeNull();
    expect(`(min-width: ${match?.[1]}px)`).toBe(MOBILE_MENU_MEDIA_QUERY);
  });
});
