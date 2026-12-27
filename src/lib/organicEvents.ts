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
    __XOVERA_GA4_ID?: string;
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
  | "generate_lead"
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
  // Send only to the Xovera GA4 property. Never send_to the Google Ads tag,
  // and never omit send_to, or the Ads tag / linked G-KZKZLYH7E3 destination
  // could receive organic conversions unintentionally.
  const ga4Id = window.__XOVERA_GA4_ID;
  if (typeof window.gtag === "function" && ga4Id) {
    const { event: _eventName, ...params } = payload;
    void _eventName;
    window.gtag("event", name, { ...params, send_to: ga4Id });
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

/**
 * Fire only after the API confirms a genuine submission was accepted.
 * Uses GA4's recommended generate_lead name so it is distinct from the
 * automatic enhanced-measurement form_submit event.
 */
export function trackFormSubmit(formId: string) {
  pushOrganicEvent("generate_lead", { form_id: formId.slice(0, 80) });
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
