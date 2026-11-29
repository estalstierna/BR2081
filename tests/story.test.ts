import { describe, expect, it } from "vitest";
import { compileStory, readStorySource } from "../build/inkPlugin";

describe("ink story", () => {
  it("compiles without errors", () => {
    const json = compileStory(readStorySource());
    expect(json.length).toBeGreaterThan(1000);
  });
});
