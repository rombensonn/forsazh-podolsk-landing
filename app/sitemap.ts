import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return ["", "/privacy", "/consent"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path ? "yearly" : "weekly",
    priority: path ? 0.3 : 1
  }));
}
