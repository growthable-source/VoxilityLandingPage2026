"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/**
 * LeadConnector mounts a tall invisible hit area around the chat bubble.
 * On mobile that area covers the sticky strategy-call button, so lift the
 * widget while this bar is on screen.
 */
function liftChatWidget(offsetPx: number) {
  const host = document.querySelector("chat-widget");
  const widget = host?.shadowRoot?.getElementById("lc_text-widget");
  if (widget instanceof HTMLElement) {
    widget.style.bottom = `${offsetPx}px`;
  }
}

/** Persistent strategy-call CTA on Australian organic pages, mobile only. */
export function StickyAuCta({ href = "#contact" }: { href?: string }) {
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => liftChatWidget(mq.matches ? 92 : 0);
    apply();
    const id = window.setInterval(apply, 500);
    mq.addEventListener("change", apply);
    return () => {
      window.clearInterval(id);
      mq.removeEventListener("change", apply);
      liftChatWidget(0);
    };
  }, []);

  return (
    <div
      data-sticky-au-cta
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100000000] border-t border-border/50 bg-background/95 p-3 pr-[4.75rem] backdrop-blur-md md:hidden"
    >
      <Button
        href={href}
        variant="hero"
        size="lg"
        className="pointer-events-auto relative z-[100000001] w-full"
        data-cta="sticky-au-strategy-call"
      >
        Book a 30-min strategy call
      </Button>
    </div>
  );
}
