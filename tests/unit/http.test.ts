import { afterEach, describe, expect, it, vi } from "vitest";
import { allowRequest, clientIp, jsonRpcError, methodNotAllowed, requestOrigin, sameOrigin } from "@/lib/http";
import { aiCatalog, serverCard } from "@/lib/discovery";

function request(url: string, headers: Record<string, string> = {}) {
  return new Request(url, { headers });
}

describe("request origin and address", () => {
  it("prefers the forwarded host and protocol", () => {
    const origin = requestOrigin(request("http://localhost:3000/api/mcp", {
      "x-forwarded-host": "desk.example",
      "x-forwarded-proto": "https",
    }));
    expect(origin).toBe("https://desk.example");
  });

  it("uses the request URL when no forwarded host is present", () => {
    expect(requestOrigin(request("http://127.0.0.1:3000/api/mcp"))).toBe("http://127.0.0.1:3000");
  });

  it("accepts a missing or matching origin and rejects another site", () => {
    const url = "http://127.0.0.1:3000/api/mcp";
    expect(sameOrigin(request(url))).toBe(true);
    expect(sameOrigin(request(url, { origin: "http://127.0.0.1:3000" }))).toBe(true);
    expect(sameOrigin(request(url, { origin: "https://evil.example" }))).toBe(false);
    expect(sameOrigin(request(url, { origin: "http://127.0.0.1:3001" }))).toBe(false);
    expect(sameOrigin(request(url, { origin: "null" }))).toBe(false);
    expect(sameOrigin(request(url, { origin: "not a url" }))).toBe(false);
  });

  it("reads the first forwarded address", () => {
    expect(clientIp(request("http://localhost/api/mcp", { "x-forwarded-for": "203.0.113.8, 10.0.0.1" }))).toBe("203.0.113.8");
    expect(clientIp(request("http://localhost/api/mcp", { "x-real-ip": "203.0.113.9" }))).toBe("203.0.113.9");
    expect(clientIp(request("http://localhost/api/mcp", { "x-forwarded-for": "," }))).toBe("local");
    expect(clientIp(request("http://localhost/api/mcp"))).toBe("local");
  });
});

describe("allowRequest", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("stops an address after 60 requests in the window", () => {
    const ip = "203.0.113.50";
    for (let count = 0; count < 60; count += 1) {
      expect(allowRequest(ip)).toBe(true);
    }
    expect(allowRequest(ip)).toBe(false);
    expect(allowRequest("203.0.113.51")).toBe(true);
  });

  it("allows the address again after the minute elapses", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-14T12:00:00Z"));
    const ip = "203.0.113.52";
    for (let count = 0; count < 60; count += 1) {
      expect(allowRequest(ip)).toBe(true);
    }
    expect(allowRequest(ip)).toBe(false);
    vi.setSystemTime(new Date("2026-12-14T12:01:00Z"));
    expect(allowRequest(ip)).toBe(true);
  });
});

describe("HTTP errors", () => {
  it("returns a JSON-RPC error and a 405 for methods other than POST", async () => {
    const error = jsonRpcError(403, "blocked");
    expect(error.status).toBe(403);
    expect(await error.json()).toEqual({
      jsonrpc: "2.0",
      error: { code: -32000, message: "blocked" },
      id: null,
    });

    const denied = methodNotAllowed();
    expect(denied.status).toBe(405);
    expect(denied.headers.get("allow")).toBe("POST");
    expect(denied.headers.get("cache-control")).toBe("no-store");
    expect(await denied.json()).toEqual({ error: "Method not allowed" });
  });
});

describe("discovery documents", () => {
  it("points the catalog at the server card and the card at the MCP endpoint", () => {
    const catalog = aiCatalog("https://desk.example");
    expect(catalog.specVersion).toBe("1.0");
    expect(catalog.entries[0]).toMatchObject({
      identifier: "urn:air:desk.example:mcp:bright-desk",
      type: "application/mcp-server-card+json",
      url: "/api/mcp/server-card",
    });

    const card = serverCard("https://desk.example");
    expect(card.name).toBe("desk.example/bright-desk");
    expect(card.title).toBe("Bright Desk");
    expect(card.remotes[0]).toMatchObject({
      type: "streamable-http",
      url: "https://desk.example/api/mcp",
    });
    expect(card.remotes[0]?.supportedProtocolVersions).toContain("2025-06-18");
  });

  it("rejects an origin that is not a URL", () => {
    expect(() => aiCatalog("not a url")).toThrow(/Invalid URL/);
    expect(() => serverCard("not a url")).toThrow(/Invalid URL/);
  });
});
