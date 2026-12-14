import { formatNumber, roundNice } from "./numbers";
import type { FormulaId } from "./types";

export type QuantityInput = {
  formula?: FormulaId;
  massKg?: number;
  accelerationMps2?: number;
  forceN?: number;
  distanceM?: number;
  speedMps?: number;
  heightM?: number;
  workJ?: number;
  timeS?: number;
  base?: number;
  exponent?: number;
};

export type QuantityResult = {
  formula: FormulaId;
  expression: string;
  substitution: string;
  result: number | string;
  unit: string;
  statement: string;
  lessonSlug: string;
  lessonUrl: string;
};

const G = 9.8;

function need(value: number | undefined, name: string, formula: FormulaId): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${formula} needs ${name}.`);
  }
  return value;
}

function guardSize(value: number): number {
  const rounded = roundNice(value);
  if (Math.abs(rounded) > 1_000_000_000_000) {
    throw new Error("That number is too large for this calculator. Try a smaller value.");
  }
  return rounded;
}

export function calculateQuantity(input: QuantityInput): QuantityResult {
  const formula = input.formula;
  if (!formula) {
    throw new Error("Name a formula. Call list_topics to see the accepted formula ids.");
  }

  switch (formula) {
    case "weight": {
      const mass = need(input.massKg, "massKg", formula);
      const result = guardSize(mass * G);
      return {
        formula,
        expression: "W = m × 9.8",
        substitution: `W = ${formatNumber(mass)} kg × 9.8 N/kg`,
        result,
        unit: "N",
        statement: `The weight is ${formatNumber(result)} newtons. This site uses g = 9.8 N/kg. A classroom estimate sometimes uses 10.`,
        lessonSlug: "measuring-force",
        lessonUrl: "/lessons/measuring-force",
      };
    }
    case "force": {
      const mass = need(input.massKg, "massKg", formula);
      const acceleration = need(input.accelerationMps2, "accelerationMps2", formula);
      const result = guardSize(mass * acceleration);
      return {
        formula,
        expression: "F = m × a",
        substitution: `F = ${formatNumber(mass)} kg × ${formatNumber(acceleration)} m/s²`,
        result,
        unit: "N",
        statement: `The force is ${formatNumber(result)} newtons. The sign of the acceleration shows the direction along the line you chose. This is a grade 8 relation.`,
        lessonSlug: "balanced-and-unbalanced-forces",
        lessonUrl: "/lessons/balanced-and-unbalanced-forces",
      };
    }
    case "work": {
      const force = need(input.forceN, "forceN", formula);
      const distance = need(input.distanceM, "distanceM", formula);
      const result = guardSize(force * distance);
      return {
        formula,
        expression: "W = F × d",
        substitution: `W = ${formatNumber(force)} N × ${formatNumber(distance)} m`,
        result,
        unit: "J",
        statement: `The work done is ${formatNumber(result)} joules. W = F × d is right when the force and the distance point the same way. If the object does not move, the work is 0 J.`,
        lessonSlug: "what-is-work",
        lessonUrl: "/lessons/what-is-work",
      };
    }
    case "kinetic_energy": {
      const mass = need(input.massKg, "massKg", formula);
      const speed = need(input.speedMps, "speedMps", formula);
      const result = guardSize(0.5 * mass * speed * speed);
      return {
        formula,
        expression: "KE = ½ × m × v²",
        substitution: `KE = ½ × ${formatNumber(mass)} kg × (${formatNumber(speed)} m/s)²`,
        result,
        unit: "J",
        statement: `The kinetic energy is ${formatNumber(result)} joules. Speed is squared, so doubling the speed multiplies the kinetic energy by 4.`,
        lessonSlug: "kinetic-and-potential-energy",
        lessonUrl: "/lessons/kinetic-and-potential-energy",
      };
    }
    case "gravitational_potential_energy": {
      const mass = need(input.massKg, "massKg", formula);
      const height = need(input.heightM, "heightM", formula);
      const result = guardSize(mass * G * height);
      return {
        formula,
        expression: "GPE = m × 9.8 × h",
        substitution: `GPE = ${formatNumber(mass)} kg × 9.8 N/kg × ${formatNumber(height)} m`,
        result,
        unit: "J",
        statement: `The gravitational potential energy is ${formatNumber(result)} joules, measured from the height you called zero. This site uses g = 9.8 N/kg.`,
        lessonSlug: "kinetic-and-potential-energy",
        lessonUrl: "/lessons/kinetic-and-potential-energy",
      };
    }
    case "power": {
      const work = need(input.workJ, "workJ", formula);
      const time = need(input.timeS, "timeS", formula);
      if (time === 0) {
        throw new Error("power needs a time greater than 0 seconds.");
      }
      const result = guardSize(work / time);
      return {
        formula,
        expression: "P = W ÷ t",
        substitution: `P = ${formatNumber(work)} J ÷ ${formatNumber(time)} s`,
        result,
        unit: "W",
        statement: `The power is ${formatNumber(result)} watts. One watt is one joule of work each second.`,
        lessonSlug: "power",
        lessonUrl: "/lessons/power",
      };
    }
    case "integer_power": {
      const base = need(input.base, "base", formula);
      const exponent = need(input.exponent, "exponent", formula);
      if (!Number.isInteger(base) || !Number.isInteger(exponent)) {
        throw new Error("integer_power needs a whole-number base and a whole-number exponent.");
      }
      if (base === 0 && exponent === 0) {
        throw new Error("0 to the power 0 is left undefined on Bright Desk.");
      }
      if (base === 0 && exponent < 0) {
        throw new Error("0 to a negative power would divide by zero, so it is undefined.");
      }
      if (exponent >= 0) {
        const result = guardSize(base ** exponent);
        return {
          formula,
          expression: "aⁿ",
          substitution: `${formatNumber(base)}^${formatNumber(exponent)}`,
          result,
          unit: "",
          statement: `${formatNumber(base)} to the power ${formatNumber(exponent)} is ${formatNumber(result)}.`,
          lessonSlug: exponent === 0 ? "zero-and-negative-exponents" : "what-is-a-power",
          lessonUrl: exponent === 0 ? "/lessons/zero-and-negative-exponents" : "/lessons/what-is-a-power",
        };
      }
      const denominator = guardSize(base ** -exponent);
      const value = guardSize(1 / denominator);
      const display = `${base < 0 && (-exponent) % 2 === 1 ? "-" : ""}1/${formatNumber(Math.abs(denominator))}`;
      return {
        formula,
        expression: "a⁻ⁿ = 1/aⁿ",
        substitution: `${formatNumber(base)}^${formatNumber(exponent)} = 1/${formatNumber(base)}^${formatNumber(-exponent)}`,
        result: display,
        unit: "",
        statement: `${formatNumber(base)} to the power ${formatNumber(exponent)} is ${display}, which is ${formatNumber(value)} as a decimal.`,
        lessonSlug: "zero-and-negative-exponents",
        lessonUrl: "/lessons/zero-and-negative-exponents",
      };
    }
    default:
      throw new Error("That formula is not on Bright Desk. Call list_topics for the accepted formula ids.");
  }
}
