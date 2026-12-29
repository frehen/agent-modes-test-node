import { describe, expect, it } from "vitest";
import { greet } from "./greet";

describe("greet", () => {
  it('returns "Hello, Ada!" for "Ada"', () => {
    expect(greet("Ada")).toBe("Hello, Ada!");
  });
});
