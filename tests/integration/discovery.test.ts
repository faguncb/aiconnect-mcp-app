import { describe, expect, it } from "vitest";
import { GET as catalogRoute } from "@/app/api/discovery/catalog/route";
import { GET as cardRoute } from "@/app/api/mcp/server-card/route";

function forwarded(path: string) {
  return new Request(`http://localhost:3000${path}`, {
    headers: {
      "x-forwarded-host": "desk.example",
      "x-forwarded-proto": "https",
    },
  });
}

describe("discovery routes", () => {
  it("serves the AI catalog with the catalog media type and open CORS", async () => {
    const response = catalogRoute(forwarded("/api/discovery/catalog"));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/ai-catalog+json");
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    const body = await response.json() as {
      specVersion: string;
      entries: Array<{ identifier: string; type: string; url: string }>;
    };
    expect(body.specVersion).toBe("1.0");
    expect(body.entries[0]).toEqual({
      identifier: "urn:air:desk.example:mcp:bright-desk",
      type: "application/mcp-server-card+json",
      url: "/api/mcp/server-card",
    });
  });

  it("serves a server card whose remote is the https MCP endpoint", async () => {
    const response = cardRoute(forwarded("/api/mcp/server-card"));
    expect(response.headers.get("content-type")).toContain("application/mcp-server-card+json");
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    const body = await response.json() as {
      name: string;
      title: string;
      remotes: Array<{ type: string; url: string; supportedProtocolVersions: string[] }>;
    };
    expect(body.name).toBe("desk.example/bright-desk");
    expect(body.title).toBe("Bright Desk");
    expect(body.remotes[0]?.type).toBe("streamable-http");
    expect(body.remotes[0]?.url).toBe("https://desk.example/api/mcp");
    expect(body.remotes[0]?.supportedProtocolVersions).toContain("2025-06-18");
  });

  it("fails when the forwarded host is not a valid URL host", () => {
    const request = new Request("http://localhost:3000/api/discovery/catalog", {
      headers: {
        "x-forwarded-host": "bad host",
        "x-forwarded-proto": "https",
      },
    });
    expect(() => catalogRoute(request)).toThrow(/Invalid URL/);
    expect(() => cardRoute(new Request("http://localhost:3000/api/mcp/server-card", {
      headers: {
        "x-forwarded-host": "bad host",
        "x-forwarded-proto": "https",
      },
    }))).toThrow(/Invalid URL/);
  });
});
