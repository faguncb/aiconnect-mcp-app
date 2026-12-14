const UNIT_WORDS =
  /\b(joules?|j|newtons?|n|watts?|w|kg|kilograms?|g|grams?|m|metres?|meters?|s|seconds?|mps|m\/s)\b/gi;

export function roundNice(value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error("That calculation did not give a finite number.");
  }
  const rounded = Math.round(value * 1000) / 1000;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatNumber(value: number): string {
  const rounded = roundNice(value);
  if (Number.isInteger(rounded)) {
    return String(rounded);
  }
  return String(rounded);
}

export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/−/g, "-")
    .replace(/[.,]/g, "")
    .replace(/\s+/g, " ");
}

export function numbersIn(value: string): number[] {
  return [...value.matchAll(/-?\d+(?:\.\d+)?/g)].map((match) => Number(match[0]));
}

export function answersMatch(given: string, expected: string, accepted: string[]): boolean {
  const student = normalizeAnswer(given);
  if (!student) {
    return false;
  }
  const targets = [expected, ...accepted].map(normalizeAnswer);
  if (targets.includes(student)) {
    return true;
  }

  const stripped = normalizeAnswer(given.replace(UNIT_WORDS, " "));
  if (targets.includes(stripped)) {
    return true;
  }

  const studentNumbers = numbersIn(stripped);
  if (studentNumbers.length !== 1) {
    return false;
  }
  const expectedNumbers = numbersIn(expected);
  if (expectedNumbers.length === 0) {
    return false;
  }
  return Math.abs(studentNumbers[0] - expectedNumbers[0]) < 0.001;
}
