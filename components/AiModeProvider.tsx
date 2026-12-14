"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import "./ai-theme.css";

function createClient() {
  const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
  if (!siteKey) {
    return new AiConnect();
  }
  return new AiConnect({ siteKey, signInCallback: "/aiconnect/callback" });
}

export default function AiModeProvider({ children }: { children: ReactNode }) {
  const [client] = useState(createClient);
  return <AiConnectProvider client={client}>{children}</AiConnectProvider>;
}
