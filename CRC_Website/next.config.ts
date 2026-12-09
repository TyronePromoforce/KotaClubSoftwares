import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server in .next/standalone, used by the Containerfile.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  // These load compiled, platform-specific binaries, so Node loads them directly instead of bundling them.
  serverExternalPackages: ["@libsql/client", "libsql", "@node-rs/argon2"],
  // The binaries are picked at runtime by platform name, which the file tracer can't see, so include them.
  outputFileTracingIncludes: {
    "/**": ["./node_modules/@libsql/*-linux-*/**", "./node_modules/@node-rs/argon2-linux-*/**", "./drizzle/**"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
