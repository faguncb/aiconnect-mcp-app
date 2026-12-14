import { serverCard } from "@/lib/discovery";
import { requestOrigin } from "@/lib/http";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return Response.json(serverCard(requestOrigin(request)), {
    headers: {
      "content-type": "application/mcp-server-card+json",
      "access-control-allow-origin": "*",
      "cache-control": "no-store",
    },
  });
}
