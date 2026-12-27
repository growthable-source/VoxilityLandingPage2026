"use client";

import { useEffect, useState } from "react";

export function StrategyCallCalendar({
  bookingUrl,
  firstName,
}: {
  bookingUrl: string;
  firstName: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const frame = document.getElementById("strategy-call-calendar");
      if (!(frame instanceof HTMLIFrameElement)) setFailed(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mt-8 text-left">
      <h4 className="text-center text-[18px] font-semibold tracking-tight text-foreground">
        Pick a time for the strategy call
      </h4>
      <p className="mx-auto mt-2 max-w-[48ch] text-center text-[14px] leading-relaxed text-muted-foreground">
        Thanks, {firstName}. Your details are with our team. Choose a time
        below. If the calendar does not load, we will still reach out within
        24 hours.
      </p>
      {!failed ? (
        <iframe
          id="strategy-call-calendar"
          title="Book a Xovera strategy call"
          src={bookingUrl}
          className="mt-5 h-[720px] w-full rounded-md border border-border/60 bg-background"
          onError={() => setFailed(true)}
        />
      ) : (
        <p className="mt-4 text-center text-[14px] text-muted-foreground">
          The calendar could not be shown here.
        </p>
      )}
      <p className="mt-4 text-center">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] font-medium text-primary underline-offset-4 hover:underline"
        >
          Open the booking calendar in a new tab
        </a>
      </p>
    </div>
  );
}
