import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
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

  beforeAll(async () => {
    await client.connect(transport);
  });

  afterAll(async () => {
    await client.close();
  });

  it("lists read-only tools and answers a calculation, a search, and a missing lesson", async () => {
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

  it("returns a tool error when a calculation or a practice check cannot be completed", async () => {
    const missingDistance = asTool(await client.callTool({
      name: "calculate_quantity",
      arguments: { formula: "work", forceN: 10 },
    }));
    expect(missingDistance.isError).toBe(true);
    expect(toolText(missingDistance)).toBe("work needs distanceM.");

    const undefinedPower = asTool(await client.callTool({
      name: "calculate_quantity",
      arguments: { formula: "integer_power", base: 0, exponent: 0 },
    }));
    expect(undefinedPower.isError).toBe(true);
    expect(toolText(undefinedPower)).toBe("0 to the power 0 is left undefined on Bright Desk.");

    const tooLarge = asTool(await client.callTool({
      name: "calculate_quantity",
      arguments: { formula: "power", workJ: 1_000_000_000, timeS: 0.000001 },
    }));
    expect(tooLarge.isError).toBe(true);
    expect(toolText(tooLarge)).toBe("That number is too large for this calculator. Try a smaller value.");

    const missingLesson = asTool(await client.callTool({
      name: "check_practice",
      arguments: { lessonSlug: "no-such-lesson", practiceId: "ten-metres", answer: "60 J" },
    }));
    expect(missingLesson.isError).toBe(true);
    expect(toolText(missingLesson)).toBe("No such lesson");

    const missingQuestion = asTool(await client.callTool({
      name: "check_practice",
      arguments: { lessonSlug: "what-is-work", practiceId: "missing-id", answer: "60 J" },
    }));
    expect(missingQuestion.isError).toBe(true);
    expect(toolText(missingQuestion)).toBe("No practice question missing-id on what-is-work.");

    const wrong = JSON.parse(toolText(asTool(await client.callTool({
      name: "check_practice",
      arguments: { lessonSlug: "what-is-work", practiceId: "still-wall", answer: "50 J" },
    })))) as { correct: boolean; note: string };
    expect(wrong.correct).toBe(false);
    expect(wrong.note).toContain("Not yet");
  });

  it("returns a tool error when the arguments or the tool name are rejected", async () => {
    const grade = asTool(await client.callTool({ name: "search_lessons", arguments: { grade: 9 } }));
    expect(grade.isError).toBe(true);
    expect(toolText(grade)).toContain("search_lessons");
    expect(toolText(grade)).toContain("grade");

    const formula = asTool(await client.callTool({ name: "calculate_quantity", arguments: { formula: "area" } }));
    expect(formula.isError).toBe(true);
    expect(toolText(formula)).toContain("calculate_quantity");

    const emptySlug = asTool(await client.callTool({ name: "get_lesson", arguments: { slug: "" } }));
    expect(emptySlug.isError).toBe(true);
    expect(toolText(emptySlug)).toContain("get_lesson");

    const unknown = asTool(await client.callTool({ name: "delete_lesson", arguments: {} }));
    expect(unknown.isError).toBe(true);
    expect(toolText(unknown)).toBe("MCP error -32602: Tool delete_lesson not found");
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

    expect(await foreign.json()).toMatchObject({
      error: { message: "This lesson server only accepts requests from Bright Desk." },
    });
    expect(await broken.json()).toMatchObject({ error: { message: "The request was not JSON." } });
    expect(await huge.json()).toMatchObject({ error: { message: "That request is too large." } });
  });

  it("rejects an empty body, a null origin, and a different port", async () => {
    const headers = {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "x-forwarded-for": "203.0.113.23",
    };
    const empty = await POST(new Request(endpoint, { method: "POST", headers, body: "" }));
    expect(empty.status).toBe(400);
    expect(await empty.json()).toMatchObject({ error: { message: "The request was not JSON." } });

    const opaque = await POST(new Request(endpoint, {
      method: "POST",
      headers: { ...headers, origin: "null", "x-forwarded-for": "203.0.113.24" },
      body: "{}",
    }));
    expect(opaque.status).toBe(403);

    const otherPort = await POST(new Request(endpoint, {
      method: "POST",
      headers: { ...headers, origin: "http://127.0.0.1:9999", "x-forwarded-for": "203.0.113.25" },
      body: "{}",
    }));
    expect(otherPort.status).toBe(403);
  });

  it("stops an address after 60 requests", async () => {
    const headers = {
      origin: endpoint.origin,
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "x-forwarded-for": "203.0.113.80",
    };
    for (let count = 0; count < 60; count += 1) {
      const allowed = await POST(new Request(endpoint, { method: "POST", headers, body: "not-json" }));
      expect(allowed.status).toBe(400);
    }
    const blocked = await POST(new Request(endpoint, { method: "POST", headers, body: "not-json" }));
    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toMatchObject({
      error: { message: "Too many lesson requests from this connection. Please try again in a minute." },
    });
  });
});
