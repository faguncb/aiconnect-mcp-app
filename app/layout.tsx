import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import AiModeProvider from "@/components/AiModeProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/discovery";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <link rel="mcp" type="application/mcp-server-card+json" href="/api/mcp/server-card" />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <AiModeProvider>
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </AiModeProvider>
      </body>
    </html>
  );
}
