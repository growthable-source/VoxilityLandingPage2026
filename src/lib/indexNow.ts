// IndexNow notifies participating search engines when public URLs change.
// The key file must be reachable at https://www.xovera.io/<key>.txt
// Paid-campaign pages stay off this list: they are noindexed and must not be
// submitted for indexing.

export const INDEXNOW_KEY = "aefc1a1b186f2889e39ce6e4fc6ab990";
export const INDEXNOW_HOST = "www.xovera.io";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;

export const INDEXNOW_URLS = [
  "https://www.xovera.io/",
  "https://www.xovera.io/facebook-instagram-ads-australia",
  "https://www.xovera.io/guides",
  "https://www.xovera.io/guides/choosing-facebook-instagram-ads-agency-australia",
  "https://www.xovera.io/guides/meta-ad-enquiry-to-booked-appointment",
  "https://www.xovera.io/agencies",
  "https://www.xovera.io/ai-for-gyms",
  "https://www.xovera.io/ai-for-med-spas",
  "https://www.xovera.io/ai-for-dental",
  "https://www.xovera.io/ai-for-medical-weight-loss",
  "https://www.xovera.io/ai-for-home-services",
  "https://www.xovera.io/ai-for-chiropractic",
] as const;

export async function submitIndexNow(
  urls: readonly string[] = INDEXNOW_URLS,
): Promise<{ ok: boolean; status: number }> {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: urls,
    }),
  });
  return { ok: res.ok, status: res.status };
}
