import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Dev only: the on-disk Turbopack cache can serve stale Tailwind CSS after files are replaced
  // (symptom: a squashed layout on first load that fixes itself on refresh).
  experimental: { turbopackFileSystemCacheForDev: false },
  // The project-manager route reads these templates from disk at request time.
  outputFileTracingIncludes: {
    "/project-manager": ["./private/**/*"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;