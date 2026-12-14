"use client";

import { useEffect, useMemo, useRef } from "react";
import type { FormEvent } from "react";
import { McpToolSource } from "@tensorpass/aiconnect";
import { useAiChat, useAiConnect } from "@tensorpass/aiconnect-react";
import { SYSTEM_PROMPT, TOOL_LABELS } from "@/lib/prompt";

type AskPanelProps = {
  open: boolean;
  draft: string;
  onDraft: (value: string) => void;
  onClose: () => void;
};

const LESSON_PATH = /(\/(?:lessons|topics)\/[a-z0-9-]+)/g;

export default function AskPanel({ open, draft, onDraft, onClose }: AskPanelProps) {
  const { client, state, openPicker } = useAiConnect();
  const tools = useMemo(() => new McpToolSource("/api/mcp", "Bright Desk"), []);
  const chat = useAiChat({ system: SYSTEM_PROMPT, tools, approval: "ask" });
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      field.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || chat.busy || !chat.connected) {
      return;
    }
    void chat.send(question);
    onDraft("");
  };

  const connected = state.status === "connected";

  return (
    <section
      className={open ? "ask-panel open" : "ask-panel"}
      role="dialog"
      aria-label="Ask Bright Desk"
      hidden={!open}
    >
      <header className="ask-head">
        <div>
          <p className="eyebrow">Ask</p>
          <h2>Your question</h2>
        </div>
        <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
          ×
        </button>
      </header>

      {state.status === "connected" ? (
        <p className="ask-status">
          Answered by your {state.providerName} account
          {state.model ? ` (${state.model})` : ""}.{" "}
          <button type="button" className="linkish" onClick={() => client.disconnect()}>
            Disconnect
          </button>
        </p>
      ) : (
        <div className="ask-connect">
          <p>
            {state.status === "checking"
              ? "Looking for an AI account on this browser."
              : "Connect the AI account you already have. Bright Desk sends it these lessons, and the answer comes back here."}
          </p>
          {state.status !== "checking" ? (
            <button type="button" className="solid" onClick={openPicker}>
              Connect your AI
            </button>
          ) : null}
        </div>
      )}

      <div className="ask-log">
        {chat.turns.length === 0 ? (
          <p className="ask-empty">
            Try a question from a lesson, such as “If I push a wall and it does not move, did I do work?”
          </p>
        ) : null}
        {chat.turns.map((turn, index) => (
          <article key={index} className="turn">
            <p className="turn-question">{turn.question}</p>
            {turn.tools.map((activity) => (
              <div key={activity.call.id} className="tool-block">
                <p className="tool-label">
                  {TOOL_LABELS[activity.call.name] ?? activity.call.name}
                  {activity.result === null ? "…" : ""}
                </p>
                <ToolCards result={activity.result} name={activity.call.name} linkAllowed={chat.linkAllowed} />
                {activity.approval?.status === "pending" && activity.decide ? (
                  <div className="approval">
                    <p>This call would change data. Bright Desk’s lessons only read, so decline it unless you asked for a change.</p>
                    <ArgumentList arguments={activity.call.arguments} />
                    <div className="approval-actions">
                      <button type="button" className="solid" onClick={() => activity.decide?.("approve")}>
                        Approve
                      </button>
                      <button type="button" className="ghost" onClick={() => activity.decide?.("decline")}>
                        Decline
                      </button>
                    </div>
                  </div>
                ) : null}
                {activity.approval?.status === "blocked" ? (
                  <div className="approval">
                    <p>Action blocked. {activity.approval.reason}</p>
                    {activity.allowAnyway ? (
                      <button type="button" className="ghost" onClick={() => activity.allowAnyway?.()}>
                        Allow anyway
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
            {turn.blocked ? (
              <p className="turn-answer">That answer was held because it pointed outside this site.</p>
            ) : (
              <Answer text={turn.answer} linkAllowed={chat.linkAllowed} />
            )}
          </article>
        ))}
        {chat.error ? (
          <p role="alert" className="ask-error">
            {chat.error}{" "}
            <button
              type="button"
              className="linkish"
              onClick={() => {
                const question = chat.turns.at(-1)?.question ?? "";
                chat.dropFailedTurn();
                if (question) {
                  void chat.send(question);
                }
              }}
            >
              Ask again
            </button>
          </p>
        ) : null}
      </div>

      <form onSubmit={submit} className="ask-form">
        <label htmlFor="ask-question">Question</label>
        <textarea
          id="ask-question"
          ref={field}
          rows={3}
          value={draft}
          onChange={(event) => onDraft(event.target.value)}
          placeholder="Ask about a lesson"
        />
        <div className="ask-actions">
          <button type="submit" className="solid" disabled={chat.busy || !connected || !draft.trim()}>
            Ask
          </button>
          {chat.busy ? (
            <button type="button" className="ghost" onClick={chat.stop}>
              Stop
            </button>
          ) : null}
          {chat.turns.length > 0 ? (
            <button type="button" className="ghost" onClick={chat.reset}>
              Start again
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

function Answer({ text, linkAllowed }: { text: string; linkAllowed: (href: string) => boolean }) {
  if (!text) {
    return null;
  }
  const parts = text.split(LESSON_PATH);
  return (
    <p className="turn-answer">
      {parts.map((part, index) => {
        if (!part.startsWith("/lessons/") && !part.startsWith("/topics/")) {
          return <span key={index}>{part}</span>;
        }
        const absolute = typeof window === "undefined" ? part : `${window.location.origin}${part}`;
        if (!linkAllowed(absolute) && !linkAllowed(part)) {
          return <span key={index}>{part}</span>;
        }
        return (
          <a key={index} href={part}>
            {part}
          </a>
        );
      })}
    </p>
  );
}

function ArgumentList({ arguments: values }: { arguments: Record<string, unknown> }) {
  const entries = Object.entries(values).filter(([key]) => key !== "aiconnect_changes_data");
  if (entries.length === 0) {
    return null;
  }
  return (
    <dl className="arg-list">
      {entries.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{typeof value === "string" ? value : JSON.stringify(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function ToolCards({
  result,
  name,
  linkAllowed,
}: {
  result: string | null;
  name: string;
  linkAllowed: (href: string) => boolean;
}) {
  if (!result || result.startsWith("Tool error:")) {
    return result ? <p className="tool-error">{result}</p> : null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(result);
  } catch {
    return null;
  }
  if (name === "search_lessons" && Array.isArray(parsed)) {
    return (
      <ul className="tool-cards">
        {parsed.map((item) => {
          if (!item || typeof item !== "object" || !("url" in item) || !("title" in item)) {
            return null;
          }
          const card = item as { url: string; title: string; summary?: string };
          return (
            <li key={card.url}>
              <a href={card.url}>{card.title}</a>
              {card.summary ? <span>{card.summary}</span> : null}
            </li>
          );
        })}
      </ul>
    );
  }
  if (name === "get_lesson" && parsed && typeof parsed === "object" && "url" in parsed && "title" in parsed) {
    const lesson = parsed as { url: string; title: string };
    return (
      <p className="tool-link">
        <a href={lesson.url}>{lesson.title}</a>
      </p>
    );
  }
  if (name === "calculate_quantity" && parsed && typeof parsed === "object" && "statement" in parsed) {
    const quantity = parsed as { statement: string; substitution?: string };
    return (
      <p className="tool-math">
        {quantity.substitution ? <strong>{quantity.substitution}</strong> : null}
        <span>{quantity.statement}</span>
      </p>
    );
  }
  if (name === "check_practice" && parsed && typeof parsed === "object" && "note" in parsed) {
    const check = parsed as { correct?: boolean; note: string };
    return <p className={check.correct ? "tool-ok" : "tool-next"}>{check.note}</p>;
  }
  return <Answer text={result} linkAllowed={linkAllowed} />;
}
