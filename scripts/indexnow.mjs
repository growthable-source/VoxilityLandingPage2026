// Notify IndexNow after a production publish. The key file must already be
// live at https://www.xovera.io/<key>.txt. Safe to re-run.

const key = "aefc1a1b186f2889e39ce6e4fc6ab990";
const host = "www.xovera.io";
const urlList = [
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
];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  }),
});

console.log(`IndexNow ${res.status} ${res.statusText}`);
if (!res.ok) process.exitCode = 1;
