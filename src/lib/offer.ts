// Current managed-service offer, set 8 December 2026. Marketing copy must
// match these figures. Do not invent other prices. Legal contract terms live
// on /terms and in the signed Order Form; this file is not a contract.

export const OFFER_SET_ON = "8 December 2026";

export const CURRENT_OFFER = {
  usd: {
    setup: 1500,
    monthly: 1200,
    setupWaivedMonths: 3,
  },
  // AUD figures match start.xovera.io: USD converted at 1.5187 on 8 Dec 2026,
  // rounded to the nearest A$50. Shown ex GST.
  aud: {
    setup: 2300,
    monthly: 1800,
    setupWaivedMonths: 3,
  },
} as const;

export function formatUsd(amount: number): string {
  return `US$${amount.toLocaleString("en-US")}`;
}

export function formatAud(amount: number): string {
  return `A$${amount.toLocaleString("en-AU")}`;
}

export const US_OFFER_SUMMARY =
  `From ${formatUsd(CURRENT_OFFER.usd.monthly)} a month, plus a ${formatUsd(CURRENT_OFFER.usd.setup)} setup fee. ` +
  `Setup is waived if you sign up for at least ${CURRENT_OFFER.usd.setupWaivedMonths} months.`;

export const AU_OFFER_SUMMARY =
  `From ${formatAud(CURRENT_OFFER.aud.monthly)} a month, plus a one-time setup fee of ${formatAud(CURRENT_OFFER.aud.setup)}. ` +
  `Setup is waived if you commit to ${CURRENT_OFFER.aud.setupWaivedMonths} months. Prices are in AUD and exclude GST.`;

export const CONTRACT_MARKETING_ANSWER =
  `The current offer has a ${CURRENT_OFFER.usd.setupWaivedMonths}-month minimum if you want the setup fee waived. ` +
  `After that, continuation is set out in the written agreement. We'll walk through the exact terms on the strategy call before anything is signed.`;

export const AU_CONTRACT_MARKETING_ANSWER =
  `The setup fee is waived on a ${CURRENT_OFFER.aud.setupWaivedMonths}-month minimum. ` +
  `We'll walk through the exact terms on your strategy call before anything is signed.`;
