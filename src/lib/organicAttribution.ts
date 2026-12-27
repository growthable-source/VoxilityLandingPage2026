// First-touch attribution for organic measurement. Pure helpers plus a
// sessionStorage capture used by the client tracker. Never stores names,
// emails, phones or other personal data.

export type Market = "au" | "us" | "other";
export type TrafficChannel =
  | "organic"
  | "paid"
  | "referral"
  | "direct"
  | "internal";

export interface AttributionSnapshot {
  landingPath: string;
  landingQuery: string;
  referrerHost: string;
  channel: TrafficChannel;
  market: Market;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const STORAGE_KEY = "xovera_organic_attr";

const SEARCH_HOSTS = [
  "google.",
  "bing.com",
  "duckduckgo.com",
  "yahoo.",
  "ecosia.org",
  "search.brave.com",
  "baidu.com",
  "yandex.",
];

const PAID_MEDIA = new Set([
  "cpc",
  "ppc",
  "paid",
  "paid_social",
  "paidsocial",
  "display",
  "cpm",
]);

export function classifyMarket(pathname: string): Market {
  const path = pathname.toLowerCase();
  if (
    path.includes("australia") ||
    path === "/guides" ||
    path.startsWith("/guides/")
  ) {
    return "au";
  }
  return "us";
}

export function hostFromUrl(input: string | null | undefined): string {
  if (!input) return "";
  try {
    return new URL(input).hostname.toLowerCase();
  } catch {
    return "";
  }
}

export function isSearchHost(host: string): boolean {
  const h = host.toLowerCase();
  return SEARCH_HOSTS.some((needle) =>
    needle.endsWith(".") ? h.includes(needle) : h === needle || h.endsWith(`.${needle}`),
  );
}

export function classifyTrafficChannel(input: {
  referrerHost: string;
  currentHost: string;
  utmMedium?: string;
  utmSource?: string;
  gclid?: string;
  fbclid?: string;
}): TrafficChannel {
  const medium = (input.utmMedium ?? "").toLowerCase();
  if (
    input.gclid ||
    input.fbclid ||
    PAID_MEDIA.has(medium) ||
    medium.includes("paid")
  ) {
    return "paid";
  }
  if (medium === "organic") return "organic";
  if (!input.referrerHost) return "direct";
  if (
    input.currentHost &&
    (input.referrerHost === input.currentHost ||
      input.referrerHost.endsWith(`.${input.currentHost}`) ||
      input.currentHost.endsWith(`.${input.referrerHost}`))
  ) {
    return "internal";
  }
  if (isSearchHost(input.referrerHost)) return "organic";
  return "referral";
}

export function readUtmFromSearch(search: string): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  gclid?: string;
  fbclid?: string;
} {
  const q = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const pick = (key: string) => q.get(key)?.slice(0, 200) || undefined;
  return {
    utmSource: pick("utm_source"),
    utmMedium: pick("utm_medium"),
    utmCampaign: pick("utm_campaign"),
    gclid: pick("gclid"),
    fbclid: pick("fbclid"),
  };
}

export function buildAttributionSnapshot(input: {
  pathname: string;
  search: string;
  referrer: string;
  currentHost: string;
}): AttributionSnapshot {
  const utm = readUtmFromSearch(input.search);
  const referrerHost = hostFromUrl(input.referrer);
  return {
    landingPath: input.pathname.slice(0, 200),
    landingQuery: input.search.slice(0, 300),
    referrerHost,
    channel: classifyTrafficChannel({
      referrerHost,
      currentHost: input.currentHost.toLowerCase(),
      utmMedium: utm.utmMedium,
      utmSource: utm.utmSource,
      gclid: utm.gclid,
      fbclid: utm.fbclid,
    }),
    market: classifyMarket(input.pathname),
    utmSource: utm.utmSource,
    utmMedium: utm.utmMedium,
    utmCampaign: utm.utmCampaign,
  };
}

export function captureAttribution(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const existing = sessionStorage.getItem(STORAGE_KEY);
    if (existing) {
      return JSON.parse(existing) as AttributionSnapshot;
    }
    const snapshot = buildAttributionSnapshot({
      pathname: window.location.pathname,
      search: window.location.search,
      referrer: document.referrer,
      currentHost: window.location.hostname,
    });
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    return snapshot;
  } catch {
    return null;
  }
}

export function readCapturedAttribution(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const existing = sessionStorage.getItem(STORAGE_KEY);
    if (existing) return JSON.parse(existing) as AttributionSnapshot;
  } catch {
    // Ignore storage failures.
  }
  return captureAttribution();
}
