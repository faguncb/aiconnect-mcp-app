import Link from "next/link";
import type { Lesson } from "@/curriculum/types";
import { gradeLabel } from "@/curriculum/format";
import { AskButton } from "./AskButton";

export function LessonView({ lesson }: { lesson: Lesson }) {
  const prompt = `I am reading "${lesson.title}" (/lessons/${lesson.slug}). Please explain the main idea in a few short sentences, then ask me one question from the lesson.`;

  return (
    <article className={`lesson subject-${lesson.subject}`}>
      <p className="crumbs">
        <Link href="/">Bright Desk</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/topics/${lesson.topicSlug}`}>{lesson.discipline}</Link>
        <span aria-hidden="true"> / </span>
        <span>{lesson.title}</span>
      </p>
      <p className="eyebrow">
        {lesson.subjectLabel} · {lesson.discipline}
      </p>
      <h1>{lesson.title}</h1>
      <p className="grade-flag">{gradeLabel(lesson.grades)}</p>
      <p className="lede">{lesson.summary}</p>
      <AskButton prompt={prompt}>Ask about this lesson</AskButton>

      {lesson.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}

      {lesson.formulas.length > 0 ? (
        <section className="formula-box">
          <h2>Formulas</h2>
          <ul>
            {lesson.formulas.map((formula) => (
              <li key={formula.expression}>
                <strong>{formula.name}</strong>
                <span className="expression">{formula.expression}</span>
                <span>{formula.meaning}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {lesson.examples.length > 0 ? (
        <section>
          <h2>Worked examples</h2>
          {lesson.examples.map((example) => (
            <div key={example.title} className="example">
              <h3>{example.title}</h3>
              <p>{example.prompt}</p>
              <ol>
                {example.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="example-answer">
                <span>Answer</span> {example.answer}
              </p>
            </div>
          ))}
        </section>
      ) : null}

      {lesson.practice.length > 0 ? (
        <section>
          <h2>Try this</h2>
          {lesson.practice.map((item, index) => (
            <div key={item.id} className="practice">
              <h3>Question {index + 1}</h3>
              <p>{item.question}</p>
              <details>
                <summary>Hint</summary>
                <p>{item.hint}</p>
              </details>
              <details>
                <summary>Answer</summary>
                <p>{item.answer}</p>
              </details>
            </div>
          ))}
        </section>
      ) : null}

      {lesson.watchouts.length > 0 ? (
        <section>
          <h2>Watch for this</h2>
          <ul className="watchouts">
            {lesson.watchouts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
