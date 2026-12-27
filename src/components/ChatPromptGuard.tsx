"use client";

import { useEffect } from "react";

/**
 * LeadConnector opens a greeting card that covers mobile CTAs. Dismiss that
 * card on small screens so the strategy-call buttons stay tappable. The chat
 * launcher itself stays available.
 */
function dismissMobileGreeting() {
  if (!window.matchMedia("(max-width: 767px)").matches) return;
  const host = document.querySelector("chat-widget");
  const root = host?.shadowRoot;
  if (!root) return;
  const buttons = Array.from(root.querySelectorAll("button"));
  const close = buttons.find((button) => {
    const label = `${button.getAttribute("aria-label") ?? ""} ${button.textContent ?? ""}`.toLowerCase();
    return label.includes("close") || label.trim() === "×" || label.trim() === "x";
  });
  close?.click();
  const widget = root.getElementById("lc_text-widget");
  if (widget instanceof HTMLElement && window.matchMedia("(max-width: 767px)").matches) {
    const contact = document.getElementById("contact");
    const contactVisible =
      Boolean(contact) &&
      contact!.getBoundingClientRect().top < window.innerHeight - 80;
    widget.style.bottom = contactVisible ? "24px" : "96px";
  }
}

export function ChatPromptGuard() {
  useEffect(() => {
    dismissMobileGreeting();
    const id = window.setInterval(dismissMobileGreeting, 700);
    const stop = window.setTimeout(() => window.clearInterval(id), 12000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(stop);
    };
  }, []);
  return null;
}
