import { describe, expect, it } from "vitest";
import { shout, whisper } from "./text";

describe("shout", () => {
  it('returns the text in upper case with "!" appended', () => {
    expect(shout("hi")).toBe("HI!");
  });
});

describe("whisper", () => {
  it('returns the text in lower case with "..." appended', () => {
    expect(whisper("Hi")).toBe("hi...");
  });
});
