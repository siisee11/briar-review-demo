import { describe, expect, it } from "bun:test";
import { checklistCounts, checklistProgress } from "./app.js";

describe("checklistCounts", () => {
  it("counts ready and remaining checklist items", () => {
    expect(checklistCounts([true, false, false])).toEqual({ ready: 1, remaining: 2 });
  });

  it("formats progress from the current checklist state", () => {
    expect(checklistProgress([true, false, false])).toBe("1 of 3 items ready");
    expect(checklistProgress([true, true, false])).toBe("2 of 3 items ready");
    expect(checklistProgress([true, true, true])).toBe("3 of 3 items ready");
  });
});
