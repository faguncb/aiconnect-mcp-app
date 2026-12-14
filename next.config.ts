import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@modelcontextprotocol/sdk", "zod"],
  async rewrites() {
    return [{ source: "/.well-known/ai-catalog.json", destination: "/api/discovery/catalog" }];
  },
};

export default nextConfig;
