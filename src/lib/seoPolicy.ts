// Shared crawl/index rules for the marketing site.
//
// Paid-campaign pages must stay out of search results. Search engines can
// only honour a noindex directive if they are allowed to fetch the URL, so
// those paths stay crawlable and are excluded from the sitemap and IndexNow.
// Private application routes stay disallowed in robots.txt.

export const SITE_URL = "https://www.xovera.io";

export const ROBOTS_DISALLOW = ["/api/", "/audit/"] as const;

export const NOINDEX_CAMPAIGN_PATHS = [
  "/free-website",
  "/ai-receptionist-australia",
] as const;

export const CAMPAIGN_PAGE_ROBOTS = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
} as const;

export const CAMPAIGN_ROBOTS_HEADER = "noindex, nofollow";

export function campaignPageUrl(
  path: (typeof NOINDEX_CAMPAIGN_PATHS)[number],
): string {
  return `${SITE_URL}${path}`;
}
