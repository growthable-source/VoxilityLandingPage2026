// URL hygiene for analytics. Removes personal data and private link tokens from
// any URL before it is handed to Google Tag Manager / GA4 as page_location or
// page_referrer. Pure functions only (no DOM access) so they can be unit-tested
// with plain Node.

/**
 * Query parameters that can carry personal data, secrets or private tokens.
 * Matched case-insensitively. utm_*, gclid, fbclid, gbraid, wbraid and other
 * attribution parameters are deliberately NOT in this list.
 */
export const SENSITIVE_QUERY_KEYS: readonly string[] = [
  "email",
  "e-mail",
  "email_address",
  "emailaddress",
  "phone",
  "phone_number",
  "phonenumber",
  "mobile",
  "tel",
  "telephone",
  "first_name",
  "firstname",
  "last_name",
  "lastname",
  "full_name",
  "fullname",
  "name",
  "company",
  "address",
  "street",
  "postcode",
  "zip",
  "key",
  "token",
  "review_key",
  "reviewkey",
  "secret",
  "password",
  "code",
  "otp",
];

/**
 * Path prefixes whose next segment is a private identifier (audit links,
 * report links, scan ids). The identifier is replaced with ":token".
 */
export const PRIVATE_PATH_PREFIXES: readonly string[] = [
  "/audit/",
  "/r/",
  "/report/",
  "/scan/",
];

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const SENSITIVE = new Set(SENSITIVE_QUERY_KEYS.map((k) => k.toLowerCase()));

function maskPath(pathname: string): string {
  for (const prefix of PRIVATE_PATH_PREFIXES) {
    if (pathname.toLowerCase().startsWith(prefix) && pathname.length > prefix.length) {
      const rest = pathname.slice(prefix.length);
      const slash = rest.indexOf("/");
      const tail = slash === -1 ? "" : rest.slice(slash);
      return pathname.slice(0, prefix.length) + ":token" + tail;
    }
  }
  return pathname;
}

function cleanSearch(search: string): string {
  if (!search) return "";
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const kept: [string, string][] = [];
  params.forEach((value, key) => {
    if (SENSITIVE.has(key.toLowerCase())) return;
    kept.push([key, value.replace(EMAIL_RE, "[email]")]);
  });
  if (kept.length === 0) return "";
  const out = new URLSearchParams();
  for (const [k, v] of kept) out.append(k, v);
  return "?" + out.toString();
}

function cleanHash(hash: string): string {
  if (!hash || hash === "#") return "";
  // Fragments such as #email=... or #access_token=... are treated like a query.
  const body = hash.slice(1);
  if (body.includes("=")) return cleanSearch(body).replace(/^\?/, "#");
  return hash.replace(EMAIL_RE, "[email]");
}

/**
 * Returns a sanitised absolute URL, or "" when the input is empty or cannot be
 * parsed as an http(s) URL. Never throws.
 */
export function sanitizeAnalyticsUrl(input: string | null | undefined, base?: string): string {
  if (!input) return "";
  try {
    const url = base ? new URL(input, base) : new URL(input);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    const path = maskPath(url.pathname).replace(EMAIL_RE, "[email]");
    return url.origin + path + cleanSearch(url.search) + cleanHash(url.hash);
  } catch {
    return "";
  }
}
