import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { buildMcpServer } from "@/lib/mcp";
import { allowRequest, clientIp, jsonRpcError, methodNotAllowed, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 100_000;

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return jsonRpcError(403, "This lesson server only accepts requests from Bright Desk.");
  }
  if (!allowRequest(clientIp(request))) {
    return jsonRpcError(429, "Too many lesson requests from this connection. Please try again in a minute.");
  }

  const text = await request.text();
  if (text.length > MAX_BODY) {
    return jsonRpcError(413, "That request is too large.");
  }

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return jsonRpcError(400, "The request was not JSON.");
  }

  const server = buildMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  request.signal.addEventListener("abort", () => {
    void transport.close();
    void server.close();
  });

  try {
    await server.connect(transport);
    const response = await transport.handleRequest(request, { parsedBody: body });
    await Promise.allSettled([transport.close(), server.close()]);
    return response;
  } catch (error) {
    console.error("MCP request failed", error);
    await Promise.allSettled([transport.close(), server.close()]);
    return jsonRpcError(500, "The lesson server could not answer that request.");
  }
}

export function GET() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}
