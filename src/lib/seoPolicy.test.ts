import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { INDEXNOW_URLS } from "./indexNow.ts";
import {
  CAMPAIGN_PAGE_ROBOTS,
  CAMPAIGN_ROBOTS_HEADER,
  NOINDEX_CAMPAIGN_PATHS,
  ROBOTS_DISALLOW,
  SITE_URL,
  campaignPageUrl,
} from "./seoPolicy.ts";

function readSrc(relativePath: string): string {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("robots crawl policy", () => {
  it("keeps private API and audit routes blocked", () => {
    assert.deepEqual([...ROBOTS_DISALLOW], ["/api/", "/audit/"]);
  });

  it("does not block paid-campaign pages that rely on noindex", () => {
    for (const path of NOINDEX_CAMPAIGN_PATHS) {
      assert.equal(
        ROBOTS_DISALLOW.some((rule) => path === rule || path.startsWith(rule)),
        false,
        `${path} must remain crawlable so crawlers can see noindex`,
      );
    }
  });

  it("wires robots.ts to the shared disallow list", () => {
    const robotsSrc = readSrc("../app/robots.ts");
    assert.match(robotsSrc, /disallow:\s*\[\.\.\.ROBOTS_DISALLOW\]/);
  });
});

describe("campaign page index controls", () => {
  it("marks campaign pages noindex, nofollow for every crawler", () => {
    assert.equal(CAMPAIGN_PAGE_ROBOTS.index, false);
    assert.equal(CAMPAIGN_PAGE_ROBOTS.follow, false);
    assert.equal(CAMPAIGN_PAGE_ROBOTS.googleBot.index, false);
    assert.equal(CAMPAIGN_PAGE_ROBOTS.googleBot.follow, false);
    assert.equal(CAMPAIGN_ROBOTS_HEADER, "noindex, nofollow");
  });

  it("uses a self-canonical on each campaign page", () => {
    assert.equal(campaignPageUrl("/free-website"), `${SITE_URL}/free-website`);
    assert.equal(
      campaignPageUrl("/ai-receptionist-australia"),
      `${SITE_URL}/ai-receptionist-australia`,
    );
  });

  it("keeps campaign pages out of the sitemap and IndexNow lists", () => {
    const sitemapSrc = readSrc("../app/sitemap.ts");
    const indexNowScript = readSrc("../../scripts/indexnow.mjs");

    for (const path of NOINDEX_CAMPAIGN_PATHS) {
      const url = campaignPageUrl(path);
      assert.equal(sitemapSrc.includes(path), false, `${path} must stay out of sitemap.ts`);
      assert.equal(
        (INDEXNOW_URLS as readonly string[]).includes(url),
        false,
        `${url} must stay out of IndexNow`,
      );
      assert.equal(
        indexNowScript.includes(url),
        false,
        `${url} must stay out of scripts/indexnow.mjs`,
      );
    }
  });

  it("applies noindex metadata on both campaign pages", () => {
    const freeWebsite = readSrc("../app/free-website/page.tsx");
    const receptionist = readSrc("../app/ai-receptionist-australia/page.tsx");

    for (const src of [freeWebsite, receptionist]) {
      assert.match(src, /CAMPAIGN_PAGE_ROBOTS/);
      assert.match(src, /campaignPageUrl/);
    }
  });
});
