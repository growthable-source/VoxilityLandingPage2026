"use client";

import { Button } from "@/components/ui/Button";

/** Persistent strategy-call CTA on Australian organic pages, mobile only. */
export function StickyAuCta({ href = "#contact" }: { href?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/90 p-3 backdrop-blur-md md:hidden">
      <Button
        href={href}
        variant="hero"
        size="lg"
        className="w-full"
        data-cta="sticky-au-strategy-call"
      >
        Book a 30-min strategy call
      </Button>
    </div>
  );
}
