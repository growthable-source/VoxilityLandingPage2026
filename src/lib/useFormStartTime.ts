"use client";

import { useEffect, useRef } from "react";

/** Records when the form mounted, without calling Date.now during render. */
export function useFormStartTime() {
  const formStartTime = useRef(0);
  useEffect(() => {
    formStartTime.current = Date.now();
  }, []);
  return formStartTime;
}
