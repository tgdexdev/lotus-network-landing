import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lotusnetwork.dev"

  return [
    {
      url: siteUrl,
      lastModified: "2026-03-26",
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
