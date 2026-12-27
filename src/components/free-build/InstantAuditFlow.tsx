"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useFormStartTime } from "@/lib/useFormStartTime";
import {
  AnalysisProgress,
  type AnalysisPhase,
} from "@/components/free-build/AnalysisProgress";
import {
  isFullName,
  isPlausibleName,
  isValidAuPhone,
  isWebsiteLike,
} from "@/lib/leadValidation";
import {
  newMetaEventId,
  readUtmParams,
  trackFreeBuildClaimed,
  trackFreeBuildLead,
  trackInstantAuditStart,
} from "@/lib/tracking";

// The URL-first funnel: web address in → analysis runs → contact details in
// while it works → "Show me my report" opens /audit/<token> with the findings.

const POLL_MS = 3000;

type Analysis = AnalysisPhase;

export function InstantAuditFlow() {
  const router = useRouter();
  const [stage, setStage] = useState<"url" | "analysing" | "no-site">("url");
  const [website, setWebsite] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  const [token, setToken] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis>("running");

  const [personName, setPersonName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gateErrors, setGateErrors] = useState<{
    personName?: string;
    business?: string;
    email?: string;
    phone?: string;
  }>({});

  /** Update a gate field and clear its error as soon as the fix is typed. */
  const updateGate = (
    key: "personName" | "business" | "email" | "phone",
    setter: (value: string) => void,
  ) => {
    return (value: string) => {
      setter(value);
      setGateErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
    };
  };
  const [submitting, setSubmitting] = useState(false);
  const [contactDone, setContactDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const formStartTime = useFormStartTime();
  const [honeypot, setHoneypot] = useState("");

  // ── Poll the analysis while it runs ────────────────────────────────────────
  useEffect(() => {
    if (!token || analysis !== "running") return;
    const id = setInterval(async () => {
      try {
        const res = await fetch(
          `/api/instant-audit/status?token=${encodeURIComponent(token)}`,
        );
        if (!res.ok) return;
        const json = (await res.json()) as { analysis?: Analysis };
        if (json.analysis && json.analysis !== "running") {
          setAnalysis(json.analysis);
        }
      } catch {
        // Transient network blips just mean we poll again.
      }
    }, POLL_MS);
    return () => clearInterval(id);
  }, [token, analysis]);

  // ── Both halves done → open the report ─────────────────────────────────────
  useEffect(() => {
    if (contactDone && analysis !== "running" && token) {
      router.push(`/audit/${token}`);
    }
  }, [contactDone, analysis, token, router]);

  const start = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isWebsiteLike(website)) {
      setUrlError(
        website.includes("@")
          ? "That's an email address — we need your website, like thompsonplumbing.com.au"
          : "Pop your web address in — like thompsonplumbing.com.au",
      );
      return;
    }
    setStarting(true);
    setUrlError(null);
    try {
      const utm = readUtmParams();
      const res = await fetch("/api/instant-audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          website: website.trim(),
          attribution: {
            ...utm,
            landingPage: window.location.href,
            referrer: document.referrer || undefined,
          },
          homepage: honeypot,
          formStartTime: formStartTime.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        token?: string;
      };
      if (!res.ok || !json.token) {
        throw new Error(json.error ?? "Something went wrong.");
      }
      setToken(json.token);
      setStage("analysing");
      trackInstantAuditStart();
    } catch (err) {
      setUrlError(
        err instanceof Error ? err.message : "Couldn't start the check. Try again.",
      );
    } finally {
      setStarting(false);
    }
  };

  // ── The no-website fast path: contact straight to the booking calendar ─────
  const [noSiteDone, setNoSiteDone] = useState(false);

  const submitNoWebsite = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: typeof gateErrors = {};
    if (!isFullName(personName)) errors.personName = "First and last name, please";
    if (!isPlausibleName(business)) errors.business = "That doesn't look like a business name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check that email address";
    if (!isValidAuPhone(phone)) {
      errors.phone = "Check the number — Australian mobiles look like 0412 345 678";
    }
    setGateErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    setServerError(null);
    const metaEventId = newMetaEventId();
    try {
      const utm = readUtmParams();
      const res = await fetch("/api/instant-audit/no-website", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: personName.trim(),
          business: business.trim(),
          email: email.trim(),
          phone: phone.trim(),
          metaEventId,
          attribution: { ...utm, landingPage: window.location.href },
          homepage: honeypot,
          formStartTime: formStartTime.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        bookingUrl?: string | null;
      };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");

      trackFreeBuildLead("no-website", metaEventId);
      trackFreeBuildClaimed();
      if (json.bookingUrl) {
        window.location.href = json.bookingUrl;
        return;
      }
      setNoSiteDone(true);
      setSubmitting(false);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Couldn't send. Please try again.",
      );
      setSubmitting(false);
    }
  };

  const submitContact = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: typeof gateErrors = {};
    if (!isFullName(personName)) {
      errors.personName = "First and last name, please";
    }
    if (!isPlausibleName(business)) {
      errors.business = "That doesn't look like a business name";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check that email address";
    if (!isValidAuPhone(phone)) {
      errors.phone = "Check the number — Australian mobiles look like 0412 345 678";
    }
    setGateErrors(errors);
    if (Object.keys(errors).length > 0 || !token) return;

    setSubmitting(true);
    setServerError(null);
    const metaEventId = newMetaEventId();
    try {
      const res = await fetch("/api/instant-audit/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token,
          name: personName.trim(),
          business: business.trim(),
          email: email.trim(),
          phone: phone.trim(),
          metaEventId,
          homepage: honeypot,
        }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error ?? "Something went wrong.");
      }
      trackFreeBuildLead("instant-audit", metaEventId);
      setContactDone(true);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Couldn't send. Please try again.",
      );
      setSubmitting(false);
    }
    // On success `submitting` stays true — the redirect effect takes it from here.
  };

  // ── Stage 1: the one box ───────────────────────────────────────────────────
  if (stage === "url") {
    return (
      <div className="gradient-border rounded-lg" id="claim">
        <form onSubmit={start} noValidate className="rounded-lg bg-card p-6 shadow-card md:p-7">
          <h2 className="text-[21px] font-semibold tracking-tight text-foreground">
            Start your free website
          </h2>
          <p className="mt-1.5 text-[14px] text-muted-foreground">
            Step one: enter your web address and we&rsquo;ll analyse your
            current site on the spot. Takes about a minute, and there&rsquo;s
            no call required to see the results.
          </p>

          <Honeypot value={honeypot} onChange={setHoneypot} />

          <div className="mt-5">
            <label
              htmlFor="instant-url"
              className="mb-2 block text-[13px] font-medium text-foreground/85"
            >
              Your website address
            </label>
            <input
              id="instant-url"
              type="url"
              inputMode="url"
              placeholder="thompsonplumbing.com.au"
              autoComplete="url"
              value={website}
              onChange={(e) => {
                setWebsite(e.target.value);
                if (urlError) setUrlError(null);
              }}
              aria-invalid={Boolean(urlError)}
              className={cn(
                "h-12 w-full rounded-md border bg-input px-3.5 text-[16px] text-foreground placeholder:text-muted-foreground/50 transition-fast focus:outline-none focus:ring-2 focus:ring-primary/20",
                urlError
                  ? "border-destructive/60 focus:border-destructive/70"
                  : "border-border/60 focus:border-primary/60",
              )}
            />
            {urlError && (
              <p className="mt-1.5 text-[12px] text-destructive">{urlError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={starting}
            className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3.5 text-[16px] font-medium text-primary-foreground shadow-primary transition-smooth hover:scale-[1.01] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {starting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            {starting ? "Starting the check…" : "Analyse my website"}
          </button>

          <p className="mt-3.5 text-center text-[12px] leading-relaxed text-muted-foreground">
            A real analysis of your live site — every number measured, nothing
            guessed.
          </p>

          <button
            type="button"
            onClick={() => setStage("no-site")}
            className="mt-4 w-full rounded-md border border-border/60 py-2.5 text-center text-[14px] font-medium text-foreground/85 transition-fast hover:border-primary/40 hover:text-foreground"
          >
            I don&rsquo;t have a website yet
          </button>
        </form>
      </div>
    );
  }

  // ── The no-website fast path ───────────────────────────────────────────────
  if (stage === "no-site") {
    if (noSiteDone) {
      return (
        <div className="gradient-border rounded-lg" id="claim">
          <div className="rounded-lg bg-card p-8 text-center shadow-card">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              You&rsquo;re in, {personName.split(/\s+/)[0]}.
            </h2>
            <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-relaxed text-muted-foreground">
              Your first website is in the queue. We&rsquo;ll ring you on{" "}
              <span className="text-foreground/90">{phone}</span> to sort a
              time for the 15 minute delivery call.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="gradient-border rounded-lg" id="claim">
        <form onSubmit={submitNoWebsite} noValidate className="rounded-lg bg-card p-6 shadow-card md:p-7">
          <h2 className="text-[21px] font-semibold tracking-tight text-foreground">
            Your first website, built free
          </h2>
          <p className="mt-1.5 text-[14px] text-muted-foreground">
            Even better — a blank slate, and nothing to tear down. Tell us
            where to send the build and pick a call time on the next screen.
          </p>

          <Honeypot value={honeypot} onChange={setHoneypot} />

          <div className="mt-5 space-y-3.5">
            <GateField
              id="nosite-name"
              label="First and last name"
              placeholder="Dave Thompson"
              autoComplete="name"
              value={personName}
              onChange={updateGate("personName", setPersonName)}
              error={gateErrors.personName}
            />
            <GateField
              id="nosite-business"
              label="Company name"
              placeholder="Thompson Plumbing"
              autoComplete="organization"
              value={business}
              onChange={updateGate("business", setBusiness)}
              error={gateErrors.business}
            />
            <GateField
              id="nosite-email"
              label="Email"
              type="email"
              inputMode="email"
              placeholder="dave@outlook.com"
              autoComplete="email"
              value={email}
              onChange={updateGate("email", setEmail)}
              error={gateErrors.email}
            />
            <GateField
              id="nosite-phone"
              label="Mobile"
              type="tel"
              inputMode="tel"
              placeholder="0412 345 678"
              autoComplete="tel"
              value={phone}
              onChange={updateGate("phone", setPhone)}
              error={gateErrors.phone}
            />
          </div>

          {serverError && (
            <p
              role="alert"
              className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-[13px] text-destructive"
            >
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3.5 text-[16px] font-medium text-primary-foreground shadow-primary transition-smooth hover:scale-[1.01] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "One moment…" : "Get my free website"}
          </button>

          <button
            type="button"
            onClick={() => setStage("url")}
            className="mt-3 w-full text-center text-[13px] text-muted-foreground transition-fast hover:text-foreground"
          >
            I do have a website — analyse it instead
          </button>
        </form>
      </div>
    );
  }

  // ── Stage 2: the wait + the gate ───────────────────────────────────────────
  return (
    <div className="gradient-border rounded-lg" id="claim">
      <div className="rounded-lg bg-card p-6 shadow-card md:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[21px] font-semibold tracking-tight text-foreground">
            {analysis === "running" ? "Analysing your site now" : "Your report is ready"}
          </h2>
          {analysis === "running" && (
            <Loader2 className="h-5 w-5 shrink-0 animate-spin text-primary" />
          )}
        </div>

        <div className="mt-5">
          <AnalysisProgress phase={analysis} />
        </div>
        {analysis === "running" && (
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
            Keep this page open — the analysis runs right here and your report
            opens the moment you ask for it below.
          </p>
        )}

        <div className="mt-6 border-t border-border/60 pt-5">
          <h3 className="text-[16px] font-semibold tracking-tight text-foreground">
            Where should the findings go?
          </h3>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            The report opens right here on this page — these details are where
            we deliver the free build.
          </p>

          <form onSubmit={submitContact} noValidate className="mt-4 space-y-3.5">
            <GateField
              id="gate-name"
              label="First and last name"
              placeholder="Dave Thompson"
              autoComplete="name"
              value={personName}
              onChange={updateGate("personName", setPersonName)}
              error={gateErrors.personName}
            />
            <GateField
              id="gate-business"
              label="Company name"
              placeholder="Thompson Plumbing"
              autoComplete="organization"
              value={business}
              onChange={updateGate("business", setBusiness)}
              error={gateErrors.business}
            />
            <GateField
              id="gate-email"
              label="Email"
              type="email"
              inputMode="email"
              placeholder="dave@thompsonplumbing.com.au"
              autoComplete="email"
              value={email}
              onChange={updateGate("email", setEmail)}
              error={gateErrors.email}
            />
            <GateField
              id="gate-phone"
              label="Mobile"
              type="tel"
              inputMode="tel"
              placeholder="0412 345 678"
              autoComplete="tel"
              value={phone}
              onChange={updateGate("phone", setPhone)}
              error={gateErrors.phone}
            />

            {serverError && (
              <p
                role="alert"
                className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-[13px] text-destructive"
              >
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3.5 text-[16px] font-medium text-primary-foreground shadow-primary transition-smooth hover:scale-[1.01] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting
                ? contactDone && analysis === "running"
                  ? "Finishing the last checks…"
                  : "One moment…"
                : "Show me my report"}
            </button>
            <p className="text-center text-[12px] leading-relaxed text-muted-foreground">
              Then, if you like what you see: a brand new site, built free and
              delivered the same day on a 15 minute call.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
    >
      <label>
        Homepage
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

function GateField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  inputMode?: "text" | "email" | "tel";
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-foreground/85">
        {label}{" "}
        <span aria-hidden className="text-primary">
          *
        </span>
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-required
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 w-full rounded-md border bg-input px-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/50 transition-fast focus:outline-none focus:ring-2 focus:ring-primary/20",
          error
            ? "border-destructive/60 focus:border-destructive/70"
            : "border-border/60 focus:border-primary/60",
        )}
      />
      {error && <p className="mt-1.5 text-[12px] text-destructive">{error}</p>}
    </div>
  );
}
