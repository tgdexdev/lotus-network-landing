import type { NextConfig } from "next"

const exportMode = "export" as const
const staticExport = process.env.STATIC_EXPORT === "1"

const nextConfig: NextConfig = {
  ...(staticExport
    ? {
        // Variable so Railpack does not mistake this for a static-export site.
        output: exportMode,
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : {
        images: { unoptimized: true },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
