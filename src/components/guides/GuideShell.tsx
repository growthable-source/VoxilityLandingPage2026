import type { ReactNode } from "react";
import Link from "next/link";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/sections/CTA";
import { StickyAuCta } from "@/components/sections/StickyAuCta";
import { AuLocale } from "@/components/AuLocale";
import { Button } from "@/components/ui/Button";
import { AU_ADS_PATH, GUIDES } from "@/lib/guides";

interface GuideShellProps {
  title: string;
  description: string;
  path: string;
  jsonLd: unknown;
  children: ReactNode;
}

export function GuideShell({
  title,
  description,
  path,
  jsonLd,
  children,
}: GuideShellProps) {
  const others = GUIDES.filter((g) => g.href !== path);

  return (
    <>
      <AuLocale />
      <Nav />
      <main className="pb-24 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <article className="container mx-auto max-w-[760px] px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span aria-hidden> / </span>
            <Link href="/guides" className="hover:text-foreground">
              Guides
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">{title}</span>
          </nav>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary-glow">
            Australian buyer guide
          </p>
          <h1
            className="mt-3 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
            style={{ letterSpacing: "-0.03em", lineHeight: 1.05 }}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="lg" href="#contact" data-cta="guide-hero-strategy-call">
              Book a 30-min strategy call
            </Button>
            <Button variant="glass" size="lg" href={AU_ADS_PATH} data-cta="guide-hero-au-ads">
              Facebook &amp; Instagram ads in Australia
            </Button>
          </div>
          <div className="guide-prose mt-12">{children}</div>

          <aside className="mt-16 rounded-lg border border-border/50 bg-card p-6 shadow-card">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-glow">
              Next step
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              See how the ads and the follow-up work together
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Xovera manages Facebook and Instagram ads for Australian
              businesses, then looks after the landing page, follow-up, booking
              and CRM that turn enquiries into booked appointments.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="hero" href={AU_ADS_PATH} data-cta="guide-footer-au-ads">
                Australian ads service
              </Button>
              <Button variant="glass" href="#contact" data-cta="guide-footer-strategy-call">
                Book a strategy call
              </Button>
            </div>
          </aside>

          {others.length > 0 && (
            <nav aria-label="Related guides" className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Related guides
              </p>
              <ul className="mt-3 space-y-2">
                {others.map((guide) => (
                  <li key={guide.href}>
                    <Link
                      href={guide.href}
                      className="text-[15px] text-primary-glow underline-offset-4 hover:underline"
                    >
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
        <CTA />
      </main>
      <Footer />
      <StickyAuCta />
    </>
  );
}
