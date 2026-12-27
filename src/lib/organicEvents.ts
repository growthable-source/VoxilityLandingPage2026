// Organic funnel events. Distinguishes CTA clicks, form starts, successful
// submissions and confirmed bookings. Never sends personal data. Honours
// Consent Mode: events are skipped when analytics_storage is denied.

import {
  captureAttribution,
  classifyMarket,
  readCapturedAttribution,
  type AttributionSnapshot,
} from "@/lib/organicAttribution";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    google_tag_data?: {
      ics?: {
        entries?: Record<string, { default?: boolean; update?: boolean }>;
      };
    };
  }
}

export type OrganicEventName =
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "booking_confirmed";

function analyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const entry = window.google_tag_data?.ics?.entries?.analytics_storage;
    if (entry && entry.update === false) return false;
    if (entry && entry.update !== true && entry.default === false) return false;
  } catch {
    // If consent state cannot be read, fall through and let GTM decide.
  }
  return true;
}

function currentPath(): string {
  if (typeof window === "undefined") return "";
  return window.location.pathname.slice(0, 200);
}

function attributionParams(): Record<string, string> {
  const attr: AttributionSnapshot | null =
    readCapturedAttribution() ?? captureAttribution();
  const pagePath = currentPath();
  return {
    page_path: pagePath,
    landing_page: attr?.landingPath ?? pagePath,
    traffic_channel: attr?.channel ?? "direct",
    market: attr?.market ?? classifyMarket(pagePath),
    page_market: classifyMarket(pagePath),
    referrer_host: attr?.referrerHost ?? "",
    ...(attr?.utmSource ? { utm_source: attr.utmSource } : {}),
    ...(attr?.utmMedium ? { utm_medium: attr.utmMedium } : {}),
    ...(attr?.utmCampaign ? { utm_campaign: attr.utmCampaign } : {}),
  };
}

function pushOrganicEvent(
  name: OrganicEventName,
  extra: Record<string, string> = {},
) {
  if (typeof window === "undefined" || !analyticsAllowed()) return;
  const payload = {
    event: name,
    ...attributionParams(),
    ...extra,
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }
}

export function trackCtaClick(ctaId: string, ctaLabel: string) {
  pushOrganicEvent("cta_click", {
    cta_id: ctaId.slice(0, 80),
    cta_label: ctaLabel.slice(0, 80),
  });
}

export function trackFormStart(formId: string) {
  pushOrganicEvent("form_start", { form_id: formId.slice(0, 80) });
}

/** Fire only after the API confirms a genuine submission was accepted. */
export function trackFormSubmit(formId: string) {
  pushOrganicEvent("form_submit", { form_id: formId.slice(0, 80) });
}

/** Fire only when a calendar booking is actually confirmed. */
export function trackBookingConfirmed(source: string) {
  pushOrganicEvent("booking_confirmed", { booking_source: source.slice(0, 80) });
}

export function attributionForLeadPayload(): Record<string, string> {
  const attr = readCapturedAttribution() ?? captureAttribution();
  const pagePath = currentPath();
  return {
    landingPage: attr?.landingPath ?? pagePath,
    submitPage: pagePath,
    trafficChannel: attr?.channel ?? "direct",
    market: attr?.market ?? classifyMarket(pagePath),
    referrerHost: attr?.referrerHost ?? "",
    utmSource: attr?.utmSource ?? "",
    utmMedium: attr?.utmMedium ?? "",
    utmCampaign: attr?.utmCampaign ?? "",
  };
}
