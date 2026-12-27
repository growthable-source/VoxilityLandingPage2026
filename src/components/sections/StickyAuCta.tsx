"use client";

import { useEffect, useState } from "react";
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
  if (host instanceof HTMLElement) {
    host.style.bottom = `${offsetPx}px`;
  }
}

/** Persistent strategy-call CTA on mobile. Hidden once the contact form is on screen. */
export function StickyAuCta({ href = "#contact" }: { href?: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const contact = document.getElementById("contact");
    const apply = () => {
      const contactVisible =
        Boolean(contact) &&
        contact!.getBoundingClientRect().top < window.innerHeight - 80;
      setHidden(contactVisible);
      liftChatWidget(mq.matches && !contactVisible ? 96 : mq.matches ? 24 : 0);
    };
    apply();
    const id = window.setInterval(apply, 400);
    mq.addEventListener("change", apply);
    window.addEventListener("scroll", apply, { passive: true });
    return () => {
      window.clearInterval(id);
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", apply);
      liftChatWidget(0);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      data-sticky-au-cta
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[99999990] border-t border-border/50 bg-background/95 p-3 pr-[4.75rem] backdrop-blur-md md:hidden"
    >
      <Button
        href={href}
        variant="hero"
        size="lg"
        className="pointer-events-auto relative z-[99999991] w-full"
        data-cta="sticky-au-strategy-call"
      >
        Book a 30-min strategy call
      </Button>
    </div>
  );
}
