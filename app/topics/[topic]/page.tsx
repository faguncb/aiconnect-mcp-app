import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { gradeLabel } from "@/curriculum/format";
import { lessonsForTopic, topicBySlug } from "@/curriculum";
import { GRADE_MAX, GRADE_MIN } from "@/curriculum/types";

type PageProps = {
  params: Promise<{ topic: string }>;
  searchParams: Promise<{ grade?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = topicBySlug(slug);
  return { title: topic?.title ?? "Topic" };
}

export default async function TopicPage({ params, searchParams }: PageProps) {
  const { topic: slug } = await params;
  const { grade: gradeParam } = await searchParams;
  const topic = topicBySlug(slug);
  if (!topic) {
    notFound();
  }

  const grade = gradeNumber(gradeParam);
  const lessons = lessonsForTopic(topic.slug, grade);
  const grades = Array.from({ length: GRADE_MAX - GRADE_MIN + 1 }, (_, index) => GRADE_MIN + index);

  return (
    <div className={`topic-page subject-${topic.subject}`}>
      <p className="crumbs">
        <Link href="/">Bright Desk</Link>
        <span aria-hidden="true"> / </span>
        <span>{topic.discipline}</span>
      </p>
      <p className="eyebrow">
        {topic.subjectLabel} · {topic.discipline}
      </p>
      <h1>{topic.title}</h1>
      <p className="lede">{topic.summary}</p>

      <nav className="grade-nav" aria-label="Filter by grade">
        <Link href={topic.url} aria-current={grade === undefined ? "page" : undefined}>
          All grades
        </Link>
        {grades.map((item) => (
          <Link
            key={item}
            href={`${topic.url}?grade=${item}`}
            aria-current={grade === item ? "page" : undefined}
          >
            Grade {item}
          </Link>
        ))}
      </nav>

      {lessons.length === 0 ? (
        <p>No lesson is marked for that grade.</p>
      ) : (
        <ul className="lesson-list">
          {lessons.map((lesson) => (
            <li key={lesson.slug}>
              <Link href={lesson.url}>
                <span className="grade-flag">{gradeLabel(lesson.grades)}</span>
                <strong>{lesson.title}</strong>
                <span>{lesson.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function gradeNumber(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }
  const grade = Number(value);
  if (!Number.isInteger(grade) || grade < GRADE_MIN || grade > GRADE_MAX) {
    return undefined;
  }
  return grade;
}
