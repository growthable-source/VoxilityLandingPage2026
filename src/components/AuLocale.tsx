"use client";

import { useEffect } from "react";

/** Sets document language to Australian English on AU pages, then restores en-US. */
export function AuLocale() {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = "en-AU";
    return () => {
      document.documentElement.lang = previous || "en-US";
    };
  }, []);
  return null;
}
