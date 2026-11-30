import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

/** Filled automatically once `site.url` (the main domain) is set in config/site.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [{ url: `${site.url.replace(/\/$/, "")}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
