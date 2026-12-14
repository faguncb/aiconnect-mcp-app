import { describe, expect, it } from "vitest";
import { gradeLabel } from "@/curriculum/format";
import {
  catalog,
  lessonBySlug,
  lessons,
  lessonsForTopic,
  publicLesson,
  runPracticeCheck,
  runSearch,
  topicBySlug,
} from "@/curriculum";
import { checkPractice } from "@/curriculum/practice";
import { GRADE_MAX, GRADE_MIN, MAX_RESULTS } from "@/curriculum/types";

describe("gradeLabel", () => {
  it("describes one grade, a span, and a gap", () => {
    expect(gradeLabel([8])).toBe("Grade 8");
    expect(gradeLabel([7, 5, 6])).toBe("Grades 5–7");
    expect(gradeLabel([5, 8])).toBe("Grades 5, 8");
    expect(gradeLabel([])).toBe("Grades 5–8");
  });
});

describe("the lesson catalog", () => {
  it("publishes both topics for grades 5 to 8", () => {
    expect(topicBySlug("work-force-energy")?.discipline).toBe("Physics");
    expect(topicBySlug("number-system-powers")?.discipline).toBe("Algebra");
    expect(topicBySlug("history")).toBeUndefined();

    const published = catalog();
    expect(published.grades).toEqual([5, 6, 7, 8]);
    expect(published.subjects.map((subject) => subject.id)).toEqual(["science", "mathematics"]);
    expect(published.formulas.map((formula) => formula.id)).toContain("integer_power");
    expect(published.lessons).toHaveLength(lessons.length);
  });

  it("keeps every lesson inside the grade range, with unique practice ids", () => {
    const slugs = new Set<string>();
    for (const lesson of lessons) {
      expect(slugs.has(lesson.slug)).toBe(false);
      slugs.add(lesson.slug);
      expect(lesson.grades.length).toBeGreaterThan(0);
      for (const grade of lesson.grades) {
        expect(grade).toBeGreaterThanOrEqual(GRADE_MIN);
        expect(grade).toBeLessThanOrEqual(GRADE_MAX);
      }
      expect(lesson.sections.length).toBeGreaterThan(0);
      const practiceIds = lesson.practice.map((item) => item.id);
      expect(new Set(practiceIds).size).toBe(practiceIds.length);
    }
  });

  it("filters a topic by grade", () => {
    const grade8 = lessonsForTopic("work-force-energy", 8).map((lesson) => lesson.slug);
    expect(grade8).toContain("power");
    expect(grade8).not.toContain("forces-push-and-pull");
  });
});

describe("searchLessons", () => {
  it("finds a lesson from the student's words and returns nothing for an unknown topic", () => {
    const wall = runSearch({ text: "push a wall" });
    expect(wall.some((lesson) => lesson.slug === "what-is-work")).toBe(true);

    const grade5 = runSearch({ subject: "science", grade: 5 });
    expect(grade5.length).toBeGreaterThan(0);
    expect(grade5.every((lesson) => lesson.grades.includes(5))).toBe(true);

    expect(runSearch({ text: "photosynthesis" })).toEqual([]);
    expect(runSearch({ text: "negative exponent", subject: "mathematics", grade: 8 })[0]?.slug).toBe(
      "zero-and-negative-exponents",
    );
  });

  it("rejects a grade or a limit outside the published range", () => {
    expect(() => runSearch({ grade: 4 })).toThrow(/whole number from 5 to 8/);
    expect(() => runSearch({ grade: 9 })).toThrow(/whole number from 5 to 8/);
    expect(() => runSearch({ grade: 5.5 })).toThrow(/whole number from 5 to 8/);
    expect(() => runSearch({ limit: 0 })).toThrow(/whole number from 1 to 6/);
    expect(() => runSearch({ limit: 1.2 })).toThrow(/whole number from 1 to 6/);
    expect(() => runSearch({ limit: MAX_RESULTS + 1 })).toThrow(/whole number from 1 to 6/);
  });

  it("returns nothing when the subject or the topic does not match", () => {
    expect(runSearch({ text: "newton", subject: "mathematics" })).toEqual([]);
    expect(runSearch({ text: "newton photosynthesis" })).toEqual([]);
    expect(lessonsForTopic("no-such-topic")).toEqual([]);
    expect(lessonsForTopic("work-force-energy", 3)).toEqual([]);
  });
});

describe("checkPractice", () => {
  it("marks a matching answer and rejects a wrong one", () => {
    const work = lessonBySlug("what-is-work");
    expect(work).toBeDefined();
    expect(checkPractice(work!, "ten-metres", "60 joules").correct).toBe(true);
    const wrong = checkPractice(work!, "still-wall", "50 J");
    expect(wrong.correct).toBe(false);
    expect(wrong.given).toBe("50 J");
    expect(wrong.note).toBe("Not yet. A useful next step: Work needs a distance. The distance here is zero.");
    const blank = checkPractice(work!, "still-wall", "   ");
    expect(blank.correct).toBe(false);
    expect(blank.given).toBe("");
    expect(runPracticeCheck("what-is-a-power", "minus-square", "-16").correct).toBe(true);
  });

  it("hides practice answers from the lesson a model can read", () => {
    const lesson = lessonBySlug("what-is-work");
    const published = publicLesson(lesson!);
    expect(published.practice[0]).toEqual({
      id: lesson!.practice[0]?.id,
      question: lesson!.practice[0]?.question,
      hint: lesson!.practice[0]?.hint,
    });
    expect(published.practice[0]).not.toHaveProperty("answer");
  });

  it("reports a missing lesson or practice question", () => {
    expect(() => runPracticeCheck("no-such-lesson", "ten-metres", "60")).toThrow(/No such lesson/);
    expect(() => runPracticeCheck("what-is-work", "missing", "60")).toThrow(/No practice question/);
  });
});
