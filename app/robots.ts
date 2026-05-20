import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/business";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/lead-admin", "/api/"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
