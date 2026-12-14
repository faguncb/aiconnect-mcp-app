import Link from "next/link";
import { AskButton } from "@/components/AskButton";
import { lessonsForTopic, topics } from "@/curriculum";

const prompts = [
  "If I push a wall and it does not move, did I do any work?",
  "What is the difference between mass and weight?",
  "Why is 36 called a square number?",
  "What does 2 to the power 3 mean?",
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">Grades 5 to 8</p>
        <h1>Two topics, explained plainly.</h1>
        <p className="lede">
          Read a lesson on work, force and energy, or on the number system and powers. When a step
          sticks, ask. The answer uses these lessons and the AI account you connect.
        </p>
      </section>

      <section className="topic-grid" aria-label="Topics">
        {topics.map((topic) => {
          const count = lessonsForTopic(topic.slug).length;
          return (
            <Link key={topic.slug} href={topic.url} className={`topic-card subject-${topic.subject}`}>
              <p className="eyebrow">
                {topic.subjectLabel} · {topic.discipline}
              </p>
              <h2>{topic.title}</h2>
              <p>{topic.summary}</p>
              <span>
                {count} lessons
              </span>
            </Link>
          );
        })}
      </section>

      <section className="how">
        <h2>How a question gets answered</h2>
        <ol>
          <li>You read a lesson on this site.</li>
          <li>You connect an AI account you already have. Bright Desk does not keep one of its own.</li>
          <li>The tutor looks up these lessons before it answers, and it shows the working for a calculation.</li>
        </ol>
      </section>

      <section className="prompts">
        <h2>Start with one of these</h2>
        <ul>
          {prompts.map((prompt) => (
            <li key={prompt}>
              <AskButton prompt={prompt}>{prompt}</AskButton>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
