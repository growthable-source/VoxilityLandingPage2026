import type { MetadataRoute } from "next";
import { ROBOTS_DISALLOW, SITE_URL } from "@/lib/seoPolicy";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /audit/* holds a lead's own teardown behind an unguessable token.
        // Paid-campaign pages (/free-website, /ai-receptionist-australia) stay
        // crawlable so search engines can see their noindex, nofollow tags.
        disallow: [...ROBOTS_DISALLOW],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
