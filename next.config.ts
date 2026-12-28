import type { NextConfig } from "next";

/** Addresses that have no language yet, except Next.js internals and files with an extension. */
const WITHOUT_LANGUAGE = "/:path((?!en(?:/|$)|ar(?:/|$)|_next/|.*\\..*).+)";
const PREFERS_ARABIC = [{ type: "header" as const, key: "accept-language", value: "[aA][rR].*" }];

const nextConfig: NextConfig = {
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "www\\.faynan\\.agency" }],
      destination: "https://faynan.agency/:path*",
      permanent: true,
    },
    // Browsers that prefer Arabic go to /ar, all others to /en.
    { source: "/", has: PREFERS_ARABIC, destination: "/ar", permanent: false },
    { source: "/", destination: "/en", permanent: false },
    { source: WITHOUT_LANGUAGE, has: PREFERS_ARABIC, destination: "/ar/:path", permanent: false },
    { source: WITHOUT_LANGUAGE, destination: "/en/:path", permanent: false },
  ],

  // Search engines should list the real domain, never the workers.dev test address.
  headers: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: ".*\\.workers\\.dev" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
};

export default nextConfig;
