import { aiCatalog } from "@/lib/discovery";
import { requestOrigin } from "@/lib/http";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return Response.json(aiCatalog(requestOrigin(request)), {
    headers: {
      "content-type": "application/ai-catalog+json",
      "access-control-allow-origin": "*",
      "cache-control": "no-store",
    },
  });
}
