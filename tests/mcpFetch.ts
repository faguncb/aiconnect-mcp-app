import { DELETE, GET, POST } from "@/app/api/mcp/route";

const CLIENT_IP = "203.0.113.10";

export async function mcpFetch(input: string | URL, init?: RequestInit): Promise<Response> {
  const url = new URL(input);
  const method = init?.method ?? "GET";
  const headers = new Headers(init?.headers);
  if (!headers.has("origin")) {
    headers.set("origin", url.origin);
  }
  if (!headers.has("x-forwarded-for")) {
    headers.set("x-forwarded-for", CLIENT_IP);
  }
  const hasBody = method !== "GET" && method !== "HEAD";
  const request = new Request(url, {
    method,
    headers,
    body: hasBody ? init?.body : undefined,
    signal: init?.signal ?? undefined,
  });

  if (url.pathname !== "/api/mcp") {
    return new Response("Not found", { status: 404 });
  }
  if (method === "POST") {
    return POST(request);
  }
  if (method === "DELETE") {
    return DELETE();
  }
  return GET();
}
