import { describe, expect, it } from "vitest";
import { answersMatch, formatNumber, normalizeAnswer, roundNice } from "@/curriculum/numbers";

describe("roundNice", () => {
  it("rounds to three decimal places and drops a negative zero", () => {
    expect(roundNice(1.23456)).toBe(1.235);
    expect(roundNice(-0.0004)).toBe(0);
    expect(Object.is(roundNice(-0.0004), -0)).toBe(false);
  });

  it("rejects a result that is not a finite number", () => {
    expect(() => roundNice(Number.POSITIVE_INFINITY)).toThrow(/finite/);
    expect(() => roundNice(Number.NaN)).toThrow(/finite/);
    expect(() => formatNumber(Number.NaN)).toThrow(/finite/);
  });
});

describe("formatNumber", () => {
  it("prints whole numbers without a decimal", () => {
    expect(formatNumber(19.6)).toBe("19.6");
    expect(formatNumber(60)).toBe("60");
  });
});

describe("answersMatch", () => {
  it("accepts the lesson answer, a listed variant, or the same number with a unit", () => {
    expect(normalizeAnswer("  Yes, 1/2. ")).toBe("yes 1/2");
    expect(answersMatch("60 joules", "60 J", ["60", "60 j"])).toBe(true);
    expect(answersMatch("−16", "−16", ["-16"])).toBe(true);
    expect(answersMatch("Yes, 1/2.", "yes, 1/2", ["yes"])).toBe(true);
  });

  it("rejects a blank answer and a different number", () => {
    expect(answersMatch("   ", "0 J", ["0"])).toBe(false);
    expect(answersMatch("50 J", "0 J", ["0", "zero", "no work"])).toBe(false);
    expect(answersMatch("-16", "16", [])).toBe(false);
    expect(answersMatch("12.002 m", "12 m", [])).toBe(false);
    expect(answersMatch("12 and 4", "12 J", ["12"])).toBe(false);
    expect(answersMatch("seven", "7", [])).toBe(false);
    expect(answersMatch("4.900 N", "4.9 N", [])).toBe(false);
  });
});
