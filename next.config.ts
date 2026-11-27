import type { NextConfig } from "next";

import { buildContentSecurityPolicy } from "./lib/csp";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  basePath: "/tools",
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ["paper"],
  experimental: {
    optimizePackageImports: ["radix-ui", "lucide-react", "framer-motion", "@iconify/utils"],
  },
  async headers() {
    const policy =
      process.env.NODE_ENV === "production"
        ? [{ key: "Content-Security-Policy", value: buildContentSecurityPolicy(process.env.MYS_CSP_CONNECT) }]
        : [];
    return [{ source: "/:path*", headers: [...securityHeaders, ...policy] }];
  },
};

export default nextConfig;
