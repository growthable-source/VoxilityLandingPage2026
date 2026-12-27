import type { MetadataRoute } from "next";

const BASE_URL = "https://www.xovera.io";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /audit/* holds a lead's own teardown behind an unguessable token.
        // /free-website and /ai-receptionist-australia are paid-traffic pages
        // that must not compete with the real site in search. Those pages
        // also carry a noindex tag.
        disallow: [
          "/api/",
          "/audit/",
          "/free-website",
          "/ai-receptionist-australia",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
