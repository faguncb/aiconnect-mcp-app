import { SUPPORTED_PROTOCOL_VERSIONS } from "@modelcontextprotocol/sdk/types.js";

export const SITE_NAME = "Bright Desk";

export const SITE_DESCRIPTION =
  "Lessons and answers on work, force and energy, and on the number system and powers, for students in grades 5 to 8.";

export function serverCard(origin: string) {
  const host = new URL(origin).host;
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: `${host}/bright-desk`,
    version: "1.0.0",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    remotes: [
      {
        type: "streamable-http",
        url: `${origin}/api/mcp`,
        supportedProtocolVersions: [...SUPPORTED_PROTOCOL_VERSIONS],
      },
    ],
  };
}

export function aiCatalog(origin: string) {
  const host = new URL(origin).host;
  return {
    specVersion: "1.0",
    entries: [
      {
        identifier: `urn:air:${host}:mcp:bright-desk`,
        type: "application/mcp-server-card+json",
        url: "/api/mcp/server-card",
      },
    ],
  };
}
