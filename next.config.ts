import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  devIndicators: false,
  outputFileTracingIncludes: {
    "/api/**": [
      "./node_modules/next/dist/compiled/next-server/app-route-turbo.runtime.prod.js",
      "./node_modules/next/dist/compiled/next-server/app-route-turbo-experimental.runtime.prod.js",
      "./node_modules/next/dist/compiled/next-server/app-route.runtime.prod.js",
    ],
  },
  outputFileTracingExcludes: {
    "*": ["./dist/**", "./data/**", "./scripts/**", "./public/buku/**"],
  },
};

export default nextConfig;
