import { describe, expect, it } from "bun:test";
import { checklistCounts, checklistProgress } from "./app.js";

describe("checklistCounts", () => {
  it("counts ready and remaining checklist items", () => {
    expect(checklistCounts([true, false, false])).toEqual({ ready: 1, remaining: 2 });
  });
});

describe("checklistProgress", () => {
  it("returns a rounded completion percentage", () => {
    expect(checklistProgress([true, false, true])).toBe(67);
  });

  it("returns zero when there are no checklist items", () => {
    expect(checklistProgress([])).toBe(0);
  });
});
