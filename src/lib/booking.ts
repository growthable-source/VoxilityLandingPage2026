// The GHL booking widget prefills its form from query params (first_name,
// last_name, email, phone), so nobody retypes details they gave us two
// minutes ago. Used by the audit claim, the no-website fast path, and the
// strategy-call form after a qualified enquiry is accepted.

/**
 * AU strategy-call calendar used by Xovera workflows:
 * "Xovera Paid Ads to GoHighLevel Discovery Call".
 * The older "Strategy Call" calendar (UL536xy0LGFv2LeLOTkl) remains available
 * as an env override if needed.
 */
export const STRATEGY_CALL_CALENDAR_ID = "93zH8YWWYFgueVAOxYl8";
export const STRATEGY_CALL_BOOKING_URL =
  "https://crm.voxility.ai/widget/booking/93zH8YWWYFgueVAOxYl8";

export interface BookingLead {
  name: string;
  email?: string;
  phone?: string;
}

function parseBookingBase(base: string | undefined, label: string): URL | null {
  if (!base) return null;
  try {
    const url = new URL(base);
    // A misconfigured value (e.g. the whole "NAME=value" line pasted into the
    // env var) must degrade to no redirect, never to sending a fresh lead to
    // a 404 — the lead is still recorded and we follow up by phone.
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      console.error(`[booking] ${label} is not an http(s) URL — skipping.`);
      return null;
    }
    return url;
  } catch {
    console.error(`[booking] ${label} did not parse as a URL — skipping.`);
    return null;
  }
}

export function appendLeadPrefill(url: URL, lead: BookingLead): string {
  const nameParts = lead.name.trim().split(/\s+/);
  const first = nameParts[0] ?? "";
  const last = nameParts.slice(1).join(" ");
  if (first) url.searchParams.set("first_name", first);
  if (last) url.searchParams.set("last_name", last);
  if (lead.email) url.searchParams.set("email", lead.email);
  if (lead.phone) url.searchParams.set("phone", lead.phone);
  return url.toString();
}

export function buildBookingUrl(lead: BookingLead): string | null {
  const url = parseBookingBase(
    process.env.NEXT_PUBLIC_BOOKING_URL,
    "NEXT_PUBLIC_BOOKING_URL",
  );
  if (!url) return null;
  return appendLeadPrefill(url, lead);
}

export function strategyCallBookingBase(): string {
  return (
    process.env.STRATEGY_CALL_BOOKING_URL ||
    process.env.NEXT_PUBLIC_STRATEGY_CALL_BOOKING_URL ||
    STRATEGY_CALL_BOOKING_URL
  );
}

/** Prefill the verified strategy-call calendar after a qualified enquiry. */
export function buildStrategyCallBookingUrl(lead: BookingLead): string | null {
  const url = parseBookingBase(
    strategyCallBookingBase(),
    "STRATEGY_CALL_BOOKING_URL",
  );
  if (!url) return null;
  return appendLeadPrefill(url, lead);
}
