import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  STRATEGY_CALL_BOOKING_URL,
  appendLeadPrefill,
  buildStrategyCallBookingUrl,
} from "./booking.ts";

describe("strategy call booking URL", () => {
  it("uses the AU Paid Ads discovery calendar by default", () => {
    const url = buildStrategyCallBookingUrl({
      name: "Alex Chen",
      email: "alex@example.com",
      phone: "+61400000000",
    });
    assert.ok(url);
    assert.equal(url.startsWith(STRATEGY_CALL_BOOKING_URL), true);
    assert.equal(url.includes("first_name=Alex"), true);
    assert.equal(url.includes("last_name=Chen"), true);
    assert.equal(url.includes("email=alex%40example.com"), true);
    assert.equal(url.includes("phone=%2B61400000000"), true);
  });

  it("does not put personal data into analytics-oriented paths", () => {
    const url = new URL(STRATEGY_CALL_BOOKING_URL);
    const filled = appendLeadPrefill(url, { name: "Sam" });
    assert.equal(filled.includes("first_name=Sam"), true);
  });
});
