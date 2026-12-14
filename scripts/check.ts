import assert from "node:assert/strict";
import { calculateQuantity } from "../curriculum/calculate";
import { lessons } from "../curriculum/index";
import { checkPractice } from "../curriculum/practice";
import { searchLessons } from "../curriculum/search";

const work = calculateQuantity({ formula: "work", forceN: 12, distanceM: 5 });
assert.equal(work.result, 60);
assert.equal(work.unit, "J");

const weight = calculateQuantity({ formula: "weight", massKg: 2 });
assert.equal(weight.result, 19.6);

const kinetic = calculateQuantity({ formula: "kinetic_energy", massKg: 40, speedMps: 3 });
assert.equal(kinetic.result, 180);

const cubed = calculateQuantity({ formula: "integer_power", base: 2, exponent: 3 });
assert.equal(cubed.result, 8);

const reciprocal = calculateQuantity({ formula: "integer_power", base: 2, exponent: -3 });
assert.equal(reciprocal.result, "1/8");

const negativeBase = calculateQuantity({ formula: "integer_power", base: -2, exponent: -1 });
assert.equal(negativeBase.result, "-1/2");

assert.throws(() => calculateQuantity({ formula: "integer_power", base: 0, exponent: 0 }));
assert.throws(() => calculateQuantity({ formula: "power", workJ: 10, timeS: 0 }));

const wall = searchLessons(lessons, { text: "push a wall" });
assert.ok(wall.some((lesson) => lesson.slug === "what-is-work"));

const grade5 = searchLessons(lessons, { subject: "science", grade: 5 });
assert.ok(grade5.length > 0);
assert.ok(grade5.every((lesson) => lesson.grades.includes(5)));

const nothing = searchLessons(lessons, { text: "photosynthesis" });
assert.deepEqual(nothing, []);

const lesson = lessons.find((item) => item.slug === "what-is-work");
assert.ok(lesson);
const right = checkPractice(lesson, "ten-metres", "60 joules");
assert.equal(right.correct, true);
const wrong = checkPractice(lesson, "still-wall", "50 J");
assert.equal(wrong.correct, false);

const square = checkPractice(
  lessons.find((item) => item.slug === "what-is-a-power")!,
  "minus-square",
  "-16",
);
assert.equal(square.correct, true);

console.log(`checked ${lessons.length} lessons`);
