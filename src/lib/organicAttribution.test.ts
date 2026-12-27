import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildAttributionSnapshot,
  classifyMarket,
  classifyTrafficChannel,
  isSearchHost,
} from "./organicAttribution.ts";
import { sanitizeAnalyticsUrl } from "./analyticsSanitize.ts";

describe("classifyMarket", () => {
  it("marks Australian service and guide paths as AU", () => {
    assert.equal(classifyMarket("/facebook-instagram-ads-australia"), "au");
    assert.equal(classifyMarket("/guides"), "au");
    assert.equal(
      classifyMarket("/guides/choosing-facebook-instagram-ads-agency-australia"),
      "au",
    );
    assert.equal(classifyMarket("/ai-receptionist-australia"), "au");
  });

  it("keeps the homepage and US industry pages as US", () => {
    assert.equal(classifyMarket("/"), "us");
    assert.equal(classifyMarket("/ai-for-gyms"), "us");
    assert.equal(classifyMarket("/agencies"), "us");
  });
});

describe("classifyTrafficChannel", () => {
  it("treats Google referrals without paid params as organic", () => {
    assert.equal(
      classifyTrafficChannel({
        referrerHost: "www.google.com",
        currentHost: "www.xovera.io",
      }),
      "organic",
    );
  });

  it("treats gclid as paid even with a search referrer", () => {
    assert.equal(
      classifyTrafficChannel({
        referrerHost: "www.google.com",
        currentHost: "www.xovera.io",
        gclid: "abc",
      }),
      "paid",
    );
  });

  it("treats empty referrer as direct", () => {
    assert.equal(
      classifyTrafficChannel({
        referrerHost: "",
        currentHost: "www.xovera.io",
      }),
      "direct",
    );
  });
});

describe("isSearchHost", () => {
  it("recognises common search engines", () => {
    assert.equal(isSearchHost("www.google.com.au"), true);
    assert.equal(isSearchHost("bing.com"), true);
    assert.equal(isSearchHost("example.com"), false);
  });
});

describe("buildAttributionSnapshot", () => {
  it("records landing path, AU market and organic channel", () => {
    const snap = buildAttributionSnapshot({
      pathname: "/guides/meta-ad-enquiry-to-booked-appointment",
      search: "",
      referrer: "https://www.google.com.au/search?q=facebook+leads",
      currentHost: "www.xovera.io",
    });
    assert.equal(snap.market, "au");
    assert.equal(snap.channel, "organic");
    assert.equal(snap.landingPath, "/guides/meta-ad-enquiry-to-booked-appointment");
    assert.equal(snap.referrerHost, "www.google.com.au");
  });
});

describe("sanitizeAnalyticsUrl", () => {
  it("strips personal query params before analytics", () => {
    const cleaned = sanitizeAnalyticsUrl(
      "https://www.xovera.io/contact?email=owner@example.com&utm_source=google",
    );
    assert.equal(cleaned.includes("email="), false);
    assert.equal(cleaned.includes("utm_source=google"), true);
  });
});
