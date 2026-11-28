import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const PAGES = ["", "/pricing", "/signup", "/contact", "/login", "/privacy", "/terms", "/refund"];
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `https://hr360flow.com${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
