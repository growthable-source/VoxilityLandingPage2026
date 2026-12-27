import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/sections/CTA";
import { StickyAuCta } from "@/components/sections/StickyAuCta";
import { AuLocale } from "@/components/AuLocale";
import { Button } from "@/components/ui/Button";
import {
  Section,
  SectionEyebrow,
  SectionHeading,
  SectionLede,
} from "@/components/ui/Section";
import { AU_ADS_PATH, GUIDES } from "@/lib/guides";

const PAGE_URL = "https://www.xovera.io/guides";
const TITLE = "Guides for Australian businesses | Xovera";
const DESCRIPTION =
  "Practical guides for Australian service businesses comparing Facebook and Instagram ads agencies, and turning Meta ad enquiries into booked appointments.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Xovera",
    type: "website",
    locale: "en_AU",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  url: PAGE_URL,
  description: DESCRIPTION,
  isPartOf: { "@type": "WebSite", name: "Xovera", url: "https://www.xovera.io" },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: GUIDES.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://www.xovera.io${guide.href}`,
      name: guide.title,
    })),
  },
};

export default function GuidesIndexPage() {
  return (
    <>
      <AuLocale />
      <Nav />
      <main className="pb-24 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
        />
        <Section bare className="pb-12 pt-32 md:pb-16 md:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">Guides</span>
          </nav>
          <SectionEyebrow>Australian guides</SectionEyebrow>
          <h1
            className="max-w-[22ch] text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl"
            style={{ lineHeight: 1.04, letterSpacing: "-0.03em" }}
          >
            Practical guides before you{" "}
            <span className="text-gradient">hire or follow up.</span>
          </h1>
          <SectionLede>
            Two buyer guides for Australian service businesses: how to choose a
            Facebook and Instagram ads agency, and what has to happen after a
            Meta ad enquiry if you want booked appointments.
          </SectionLede>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="lg" href="#contact" data-cta="guides-index-strategy-call">
              Book a 30-min strategy call
            </Button>
            <Button variant="glass" size="lg" href={AU_ADS_PATH} data-cta="guides-index-au-ads">
              Australian ads service
            </Button>
          </div>
        </Section>

        <Section>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="group block h-full">
                  <article className="gradient-border h-full rounded-lg transition-smooth group-hover:-translate-y-0.5">
                    <div className="flex h-full flex-col rounded-lg bg-card p-7 shadow-card">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-glow">
                        {guide.intent}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                        {guide.title}
                      </h2>
                      <p className="mt-4 grow text-[15px] leading-relaxed text-muted-foreground">
                        {guide.description}
                      </p>
                      <span className="mt-6 text-[14px] font-medium text-primary">
                        Read the guide
                      </span>
                    </div>
                  </article>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
        <CTA />
      </main>
      <Footer />
      <StickyAuCta />
    </>
  );
}
