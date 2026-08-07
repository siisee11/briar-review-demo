import { describe, expect, it } from "bun:test";
import { checklistCounts } from "./app.js";

describe("checklistCounts", () => {
  it("counts ready and remaining checklist items", () => {
    expect(checklistCounts([true, false, false])).toEqual({ ready: 1, remaining: 2 });
  });
});
