import type { Lesson, LessonCard, SubjectId } from "./types";
import { GRADE_MAX, GRADE_MIN, MAX_RESULTS } from "./types";

const STOP_WORDS = new Set([
  "a", "an", "the", "of", "to", "is", "in", "on", "my", "me", "do", "did", "how",
  "why", "what", "when", "for", "and", "or", "it", "if", "am", "im", "i", "be",
  "does", "can", "please", "tell", "explain", "about",
]);

export type SearchInput = {
  text?: string;
  subject?: SubjectId;
  grade?: number;
  limit?: number;
};

export function lessonUrl(slug: string): string {
  return `/lessons/${slug}`;
}

export function toCard(lesson: Lesson): LessonCard {
  return {
    slug: lesson.slug,
    title: lesson.title,
    grades: lesson.grades,
    subject: lesson.subject,
    subjectLabel: lesson.subjectLabel,
    discipline: lesson.discipline,
    topic: lesson.topic,
    topicSlug: lesson.topicSlug,
    summary: lesson.summary,
    url: lessonUrl(lesson.slug),
  };
}

function tokensOf(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 0 && !STOP_WORDS.has(token) && (token.length >= 2 || /\d/.test(token)));
}

function haystack(lesson: Lesson): { title: string; keywords: string; summary: string; body: string } {
  return {
    title: lesson.title.toLowerCase(),
    keywords: lesson.keywords.join(" ").toLowerCase(),
    summary: lesson.summary.toLowerCase(),
    body: [
      ...lesson.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
      ...lesson.formulas.flatMap((formula) => [formula.name, formula.expression, formula.meaning]),
      ...lesson.watchouts,
    ]
      .join(" ")
      .toLowerCase(),
  };
}

export function searchLessons(lessons: Lesson[], input: SearchInput): LessonCard[] {
  const grade = input.grade;
  if (grade !== undefined && (!Number.isInteger(grade) || grade < GRADE_MIN || grade > GRADE_MAX)) {
    throw new Error(`grade must be a whole number from ${GRADE_MIN} to ${GRADE_MAX}.`);
  }
  const limit = input.limit ?? MAX_RESULTS;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_RESULTS) {
    throw new Error(`limit must be a whole number from 1 to ${MAX_RESULTS}.`);
  }

  const tokens = input.text ? tokensOf(input.text) : [];
  const ranked = lessons
    .filter((lesson) => (input.subject ? lesson.subject === input.subject : true))
    .filter((lesson) => (grade === undefined ? true : lesson.grades.includes(grade)))
    .map((lesson) => {
      if (tokens.length === 0) {
        return { lesson, score: 1 };
      }
      const fields = haystack(lesson);
      let score = 0;
      for (const token of tokens) {
        const inTitle = fields.title.includes(token);
        const inKeywords = fields.keywords.includes(token);
        const inSummary = fields.summary.includes(token);
        const inBody = fields.body.includes(token);
        if (!inTitle && !inKeywords && !inSummary && !inBody) {
          return { lesson, score: 0 };
        }
        score += (inTitle ? 3 : 0) + (inKeywords ? 2 : 0) + (inSummary ? 1 : 0) + (inBody ? 1 : 0);
      }
      return { lesson, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.lesson.grades[0] - b.lesson.grades[0] || a.lesson.title.localeCompare(b.lesson.title));

  return ranked.slice(0, limit).map((item) => toCard(item.lesson));
}

export function getLesson(lessons: Lesson[], slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}
