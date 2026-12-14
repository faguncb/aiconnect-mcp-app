import { answersMatch } from "./numbers";
import type { Lesson } from "./types";

export type PracticeCheck = {
  lessonSlug: string;
  practiceId: string;
  correct: boolean;
  given: string;
  expected: string;
  note: string;
};

export function checkPractice(lesson: Lesson, practiceId: string, given: string): PracticeCheck {
  const item = lesson.practice.find((practice) => practice.id === practiceId);
  if (!item) {
    throw new Error(`No practice question ${practiceId} on ${lesson.slug}.`);
  }
  const correct = answersMatch(given, item.answer, item.accepted);
  return {
    lessonSlug: lesson.slug,
    practiceId,
    correct,
    given: given.trim(),
    expected: item.answer,
    note: correct
      ? "That matches the lesson."
      : `Not yet. A useful next step: ${item.hint}`,
  };
}
