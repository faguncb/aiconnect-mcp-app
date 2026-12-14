import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { afterAll, describe, expect, it } from "vitest";
import { DELETE, GET, POST } from "@/app/api/mcp/route";
import { mcpFetch } from "../mcpFetch";

const endpoint = new URL("http://127.0.0.1:3000/api/mcp");

type ToolResult = {
  isError?: boolean;
  content?: Array<{ type: string; text?: string }>;
};

function asTool(result: unknown): ToolResult {
  return result as ToolResult;
}

function toolText(result: ToolResult): string {
  return result.content?.find((block) => block.type === "text")?.text ?? "";
}

describe("the MCP route", () => {
  const transport = new StreamableHTTPClientTransport(endpoint, { fetch: mcpFetch });
  const client = new Client({ name: "bright-desk-test", version: "1.0.0" });

  afterAll(async () => {
    await client.close();
  });

  it("lists read-only tools and answers a calculation, a search, and a missing lesson", async () => {
    await client.connect(transport);
    const listed = await client.listTools();
    const names = listed.tools.map((tool) => tool.name);
    expect(names).toEqual([
      "list_topics",
      "search_lessons",
      "get_lesson",
      "calculate_quantity",
      "check_practice",
    ]);
    for (const tool of listed.tools) {
      expect(tool.annotations?.readOnlyHint).toBe(true);
      expect(tool.annotations?.openWorldHint).toBe(false);
    }

    const topics = JSON.parse(toolText(asTool(await client.callTool({ name: "list_topics", arguments: {} })))) as {
      subjects: Array<{ id: string }>;
    };
    expect(topics.subjects.map((subject) => subject.id)).toEqual(["science", "mathematics"]);

    const work = JSON.parse(toolText(asTool(await client.callTool({
      name: "calculate_quantity",
      arguments: { formula: "work", forceN: 40, distanceM: 3 },
    })))) as { result: number; unit: string; statement: string };
    expect(work.result).toBe(120);
    expect(work.unit).toBe("J");
    expect(work.statement).toContain("120 joules");

    const found = JSON.parse(toolText(asTool(await client.callTool({
      name: "search_lessons",
      arguments: { text: "negative exponent", subject: "mathematics", grade: 8 },
    })))) as Array<{ slug: string }>;
    expect(found[0]?.slug).toBe("zero-and-negative-exponents");

    const missing = asTool(await client.callTool({ name: "get_lesson", arguments: { slug: "no-such-lesson" } }));
    expect(missing.isError).toBe(true);
    expect(toolText(missing)).toBe("No such lesson");
  });

  it("answers GET and DELETE with 405", async () => {
    const get = await GET();
    const deleted = await DELETE();
    expect(get.status).toBe(405);
    expect(deleted.status).toBe(405);
    expect(get.headers.get("allow")).toBe("POST");
  });

  it("rejects another origin, a body that is not JSON, and a body that is too large", async () => {
    const headers = {
      origin: "https://evil.example",
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    };
    const foreign = await POST(new Request(endpoint, { method: "POST", headers, body: "{}" }));
    expect(foreign.status).toBe(403);

    const broken = await POST(new Request(endpoint, {
      method: "POST",
      headers: { ...headers, origin: endpoint.origin, "x-forwarded-for": "203.0.113.21" },
      body: "not-json",
    }));
    expect(broken.status).toBe(400);

    const huge = await POST(new Request(endpoint, {
      method: "POST",
      headers: { ...headers, origin: endpoint.origin, "x-forwarded-for": "203.0.113.22" },
      body: "x".repeat(100_001),
    }));
    expect(huge.status).toBe(413);
  });
});
