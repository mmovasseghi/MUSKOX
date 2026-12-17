import type { NextConfig } from "next";

const config: NextConfig = {
  ...(process.env.MUSKOX_STATIC === "1" ? { output: "export" as const } : {}),
  devIndicators: false,
  agentRules: false,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { agentUpgrade: false, optimizePackageImports: ["@react-three/drei"] },
};
export default config;
