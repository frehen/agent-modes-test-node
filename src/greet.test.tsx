import { describe, expect, it } from "vitest";
import { greet } from "./greet";

describe("greet", () => {
  it("greets a person by name", () => {
    expect(greet("Ada")).toBe("Hello, Ada!");
  });

  it("greets an empty name", () => {
    expect(greet("")).toBe("Hello, !");
  });
});
