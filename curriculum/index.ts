import { algebraLessons } from "./algebra";
import { physicsLessons } from "./physics";
import { checkPractice } from "./practice";
import { getLesson, lessonUrl, searchLessons, toCard } from "./search";
import { FORMULAS, type Lesson, type SubjectId } from "./types";

export const lessons: Lesson[] = [...physicsLessons, ...algebraLessons];

export const topics = [
  {
    slug: "work-force-energy",
    subject: "science" as const,
    subjectLabel: "Science" as const,
    discipline: "Physics" as const,
    title: "Work, Force and Energy",
    summary: "Pushes and pulls, when a force does work, and how energy changes form.",
    url: "/topics/work-force-energy",
  },
  {
    slug: "number-system-powers",
    subject: "mathematics" as const,
    subjectLabel: "Mathematics" as const,
    discipline: "Algebra" as const,
    title: "Number System and Powers",
    summary: "From whole numbers to integers and rationals, then squares, cubes, and exponents.",
    url: "/topics/number-system-powers",
  },
];

export function topicBySlug(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function lessonsForTopic(slug: string, grade?: number) {
  return lessons
    .filter((lesson) => lesson.topicSlug === slug)
    .filter((lesson) => (grade === undefined ? true : lesson.grades.includes(grade)))
    .map(toCard);
}

export function lessonBySlug(slug: string) {
  return getLesson(lessons, slug);
}

export function publicLesson(lesson: Lesson) {
  return {
    ...toCard(lesson),
    sections: lesson.sections,
    formulas: lesson.formulas,
    examples: lesson.examples,
    practice: lesson.practice.map(({ id, question, hint }) => ({ id, question, hint })),
    watchouts: lesson.watchouts,
  };
}

export function catalog() {
  return {
    grades: [5, 6, 7, 8],
    subjects: topics.map((topic) => ({
      id: topic.subject,
      label: topic.subjectLabel,
      discipline: topic.discipline,
      topic: topic.title,
      topicSlug: topic.slug,
      url: topic.url,
    })),
    formulas: FORMULAS,
    lessons: lessons.map(toCard),
  };
}

export function runSearch(input: { text?: string; subject?: SubjectId; grade?: number; limit?: number }) {
  return searchLessons(lessons, input);
}

export function runPracticeCheck(slug: string, practiceId: string, answer: string) {
  const lesson = lessonBySlug(slug);
  if (!lesson) {
    throw new Error("No such lesson");
  }
  return checkPractice(lesson, practiceId, answer);
}

export { lessonUrl };
