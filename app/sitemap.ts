import type { MetadataRoute } from "next"
import { projects } from "@/content/portfolio"

export default function sitemap(): MetadataRoute.Sitemap {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const base = host ? `https://${host}` : "http://localhost:3000"
  return ["", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: base + path }))
}
