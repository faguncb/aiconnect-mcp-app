"use client";

export function AskButton({ prompt, children }: { prompt: string; children: string }) {
  return (
    <button
      type="button"
      className="text-button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("bright-desk-ask", { detail: prompt }));
      }}
    >
      {children}
    </button>
  );
}
