"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/organicAttribution";
import { trackBookingConfirmed, trackCtaClick } from "@/lib/organicEvents";

const CTA_TEXT =
  /book a (?:30-min )?strategy call|book a call|talk to us|book a demo|request a strategy call/i;

function isBookingConfirmation(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const record = data as Record<string, unknown>;
  const type = String(record.type ?? record.event ?? record.action ?? "").toLowerCase();
  if (!type) return false;
  return (
    type.includes("booking_complete") ||
    type.includes("booking-complete") ||
    type.includes("appointment_booked") ||
    type === "msgsndr-booking-complete" ||
    (type.includes("calendar") && type.includes("book"))
  );
}

/**
 * Site-wide organic measurement: first-touch attribution, CTA click
 * delegation, and calendar booking confirmation messages. Form start and
 * successful submit events are fired from the form components themselves.
 */
export function OrganicFunnelTracker() {
  useEffect(() => {
    captureAttribution();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest("a,button");
      if (!el) return;
      const labelled = el.getAttribute("data-cta");
      const href = el.getAttribute("href") ?? "";
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
      const looksLikeCta =
        Boolean(labelled) ||
        href.includes("#contact") ||
        href.includes("/#contact") ||
        CTA_TEXT.test(text);
      if (!looksLikeCta) return;
      trackCtaClick(labelled || href || "cta", text || labelled || "cta");
    };

    let bookingRecorded = false;
    const onMessage = (event: MessageEvent) => {
      const origin = event.origin.toLowerCase();
      const trusted =
        origin.includes("leadconnectorhq.com") ||
        origin.includes("msgsndr.com") ||
        origin.includes("crm.voxility.ai") ||
        origin.includes("xovera.io");
      if (!trusted || bookingRecorded) return;
      if (isBookingConfirmation(event.data)) {
        bookingRecorded = true;
        trackBookingConfirmed("calendar-widget");
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
