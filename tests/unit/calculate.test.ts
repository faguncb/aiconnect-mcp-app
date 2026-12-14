import { describe, expect, it } from "vitest";
import { calculateQuantity } from "@/curriculum/calculate";

describe("calculateQuantity", () => {
  it("computes work, weight, kinetic energy, potential energy, force, and power", () => {
    const work = calculateQuantity({ formula: "work", forceN: 12, distanceM: 5 });
    expect(work.result).toBe(60);
    expect(work.unit).toBe("J");
    expect(work.lessonUrl).toBe("/lessons/what-is-work");

    expect(calculateQuantity({ formula: "weight", massKg: 2 }).result).toBe(19.6);
    expect(calculateQuantity({ formula: "kinetic_energy", massKg: 40, speedMps: 3 }).result).toBe(180);
    expect(calculateQuantity({ formula: "gravitational_potential_energy", massKg: 1, heightM: 2 }).result).toBe(19.6);
    expect(calculateQuantity({ formula: "force", massKg: 10, accelerationMps2: 2 }).result).toBe(20);
    expect(calculateQuantity({ formula: "power", workJ: 1200, timeS: 6 }).result).toBe(200);
  });

  it("writes a negative integer power as a fraction", () => {
    expect(calculateQuantity({ formula: "integer_power", base: 2, exponent: 3 }).result).toBe(8);
    expect(calculateQuantity({ formula: "integer_power", base: 2, exponent: -3 }).result).toBe("1/8");
    expect(calculateQuantity({ formula: "integer_power", base: -2, exponent: -1 }).result).toBe("-1/2");
    expect(calculateQuantity({ formula: "integer_power", base: -2, exponent: -3 }).result).toBe("-1/8");
  });

  it("refuses undefined powers and a time of zero", () => {
    expect(() => calculateQuantity({ formula: "integer_power", base: 0, exponent: 0 })).toThrow(/undefined/);
    expect(() => calculateQuantity({ formula: "integer_power", base: 0, exponent: -1 })).toThrow(/undefined/);
    expect(() => calculateQuantity({ formula: "power", workJ: 10, timeS: 0 })).toThrow(/greater than 0/);
  });

  it("names the missing field and an unknown formula", () => {
    expect(() => calculateQuantity({})).toThrow(/formula/);
    expect(() => calculateQuantity({ formula: "work", forceN: 10 })).toThrow(/distanceM/);
    expect(() => calculateQuantity({ formula: "integer_power", base: 1.5, exponent: 2 })).toThrow(/whole-number/);
  });
});
