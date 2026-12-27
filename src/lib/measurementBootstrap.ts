// Inline <head> bootstrap for Xovera measurement. Rendered by src/app/layout.tsx
// BEFORE the direct Google tag (src/components/GoogleTag.tsx, AW-11078657396).
// It replaces the old unconditional GTM snippet.
//
// Responsibilities:
//  1. Consent Mode v2 defaults, queued before any Google tag or GTM loads.
//  2. A consent update hook (window.xoveraUpdateConsent) for a future CMP.
//  3. Host guard: GTM and the Xovera GA4 property G-N0LDZ5R7CM load only on
//     Xovera hosts. voxility.ai serves the same HTML but must not load them.
//     The published GTM container currently has no tags. AW-11078657396 lists
//     G-KZKZLYH7E3 as a linked destination; organic events must not be sent
//     there or to Google Ads.
//  4. Sanitised page_location / page_referrer pushed to dataLayer for GTM.
//
// The sanitiser below mirrors src/lib/analyticsSanitize.ts (unit-tested).

import {
  PRIVATE_PATH_PREFIXES,
  SENSITIVE_QUERY_KEYS,
} from "@/lib/analyticsSanitize";

/** Hosts on which GTM-MZJFTGNK and the Xovera GA4 property may load. */
export const XOVERA_MEASUREMENT_HOSTS: readonly string[] = [
  "www.xovera.io",
  "xovera.io",
  "start.xovera.io",
];

/** Xovera GA4 measurement ID. Public in page source. Env var still wins. */
export const XOVERA_GA4_ID = "G-N0LDZ5R7CM";

/**
 * Consent Mode v2 defaults. "granted" matches today's implicit behaviour, so
 * the existing AW-11078657396 tag and its shared Ramp destination
 * G-KZKZLYH7E3 behave exactly as before. Change only after Ryan decides the
 * consent policy; any change here also affects AW / Ramp on this site.
 */
export const CONSENT_DEFAULTS = {
  ad_storage: "granted",
  analytics_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
} as const;

const BOOTSTRAP_JS = [
  "(function(w,d){try{",
  "var C=__CFG__;",
  "w.dataLayer=w.dataLayer||[];",
  "function gtag(){w.dataLayer.push(arguments);}",
  "w.gtag=w.gtag||gtag;",
  "gtag('consent','default',{ad_storage:C.consent.ad_storage,analytics_storage:C.consent.analytics_storage,ad_user_data:C.consent.ad_user_data,ad_personalization:C.consent.ad_personalization});",
  "w.xoveraUpdateConsent=function(s){s=s||{};var u={},ok={granted:1,denied:1};['ad_storage','analytics_storage','ad_user_data','ad_personalization'].forEach(function(k){if(ok[s[k]])u[k]=s[k];});gtag('consent','update',u);try{w.dataLayer.push({event:'xovera_consent_update'});}catch(e){}};",
  "var SENS={};C.keys.forEach(function(k){SENS[k.toLowerCase()]=1;});",
  "var EMAIL=/[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}/gi;",
  "function maskPath(p){for(var i=0;i<C.paths.length;i++){var pre=C.paths[i];if(p.toLowerCase().indexOf(pre)===0&&p.length>pre.length){var rest=p.slice(pre.length),sl=rest.indexOf('/'),tail=sl===-1?'':rest.slice(sl);return p.slice(0,pre.length)+':token'+tail;}}return p;}",
  "function cleanSearch(s){if(!s)return '';var p=new URLSearchParams(s.charAt(0)==='?'?s.slice(1):s),kept=[];p.forEach(function(v,k){if(SENS[k.toLowerCase()])return;kept.push([k,String(v).replace(EMAIL,'[email]')]);});if(!kept.length)return '';var o=new URLSearchParams();kept.forEach(function(kv){o.append(kv[0],kv[1]);});return '?'+o.toString();}",
  "function cleanHash(h){if(!h||h==='#')return '';var b=h.slice(1);if(b.indexOf('=')>-1)return cleanSearch(b).replace(/^\\?/,'#');return h.replace(EMAIL,'[email]');}",
  "function clean(u,base){if(!u)return '';try{var x=base?new URL(u,base):new URL(u);if(x.protocol!=='http:'&&x.protocol!=='https:')return '';return x.origin+maskPath(x.pathname).replace(EMAIL,'[email]')+cleanSearch(x.search)+cleanHash(x.hash);}catch(e){return '';}}",
  "w.xoveraSanitizeUrl=clean;",
  "var host=(w.location.hostname||'').toLowerCase();",
  "var allowed=C.hosts.indexOf(host)>-1;",
  "var ref='';try{ref=d.referrer||'';}catch(e){}",
  "w.dataLayer.push({event:'xovera_page_context',xovera_measurement_host:allowed,page_location:clean(w.location.href),page_referrer:clean(ref)});",
  "var lastLoc=clean(w.location.href);var lastRef=clean(ref);",
  "function refresh(){try{var cur=clean(w.location.href);if(cur===lastLoc)return;lastRef=lastLoc;lastLoc=cur;w.dataLayer.push({event:'xovera_page_context',xovera_measurement_host:allowed,page_location:cur,page_referrer:lastRef});}catch(e){}}",
  "try{var hs=w.history;['pushState','replaceState'].forEach(function(k){var o=hs&&hs[k];if(typeof o!=='function')return;hs[k]=function(){var r=o.apply(this,arguments);setTimeout(refresh,0);return r;};});w.addEventListener('popstate',function(){setTimeout(refresh,0);});}catch(e){}",
  "if(!allowed)return;",
  "w.__XOVERA_GA4_ID=C.ga4Id||'';",
  "if(C.ga4Id){var g=d.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.ga4Id);(d.head||d.documentElement).appendChild(g);gtag('js',new Date());gtag('config',C.ga4Id,{send_page_view:true,page_location:lastLoc,page_referrer:lastRef});}",
  "w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
  "var f=d.getElementsByTagName('script')[0],j=d.createElement('script');",
  "j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(C.gtmId);",
  "if(f&&f.parentNode){f.parentNode.insertBefore(j,f);}else{(d.head||d.documentElement).appendChild(j);}",
  "}catch(e){}})(window,document);",
].join("\n");

export function buildMeasurementBootstrap(
  gtmId: string,
  ga4Id: string = XOVERA_GA4_ID,
): string {
  const cfg = JSON.stringify({
    gtmId,
    ga4Id,
    hosts: XOVERA_MEASUREMENT_HOSTS,
    consent: CONSENT_DEFAULTS,
    keys: SENSITIVE_QUERY_KEYS,
    paths: PRIVATE_PATH_PREFIXES,
  }).replace(/</g, "\\u003c");
  return BOOTSTRAP_JS.replace("__CFG__", () => cfg);
}
