"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AskPanel = dynamic(() => import("./AskPanel"), { ssr: false });

export function AskDock() {
  const [openedOnce, setOpenedOnce] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");

  const show = useCallback((prompt?: string) => {
    if (prompt) {
      setDraft(prompt);
    }
    setOpenedOnce(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onAsk = (event: Event) => {
      const prompt = event instanceof CustomEvent && typeof event.detail === "string" ? event.detail : undefined;
      show(prompt);
    };
    window.addEventListener("bright-desk-ask", onAsk);
    return () => window.removeEventListener("bright-desk-ask", onAsk);
  }, [show]);

  return (
    <>
      <button type="button" className="ask-launcher" onClick={() => (open ? setOpen(false) : show())}>
        {open ? "Close" : "Ask"}
      </button>
      {openedOnce ? (
        <AskPanel open={open} draft={draft} onDraft={setDraft} onClose={() => setOpen(false)} />
      ) : null}
    </>
  );
}
