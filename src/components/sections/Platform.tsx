import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section, SectionEyebrow } from "@/components/ui/Section";

const AU_ADS_PATH = "/facebook-instagram-ads-australia";

// Managed service (not software). Replaces the retired ads app card.
const managedService = {
  name: "Facebook & Instagram ads",
  label: "Managed service · Australia",
  href: AU_ADS_PATH,
  body: "We manage your Meta ads, then build the landing page and handle the follow-up and booking that turn enquiries into booked appointments.",
  cta: "See the Australian ads service",
};

const products = [
  {
    name: "Xovera AI",
    domain: "app.xovera.io",
    href: "https://app.xovera.io/",
    body: "Conversational, agentic AI that answers, qualifies, books, and writes back to your CRM.",
  },
  {
    name: "Xovera Go",
    domain: "go.xovera.io",
    href: "https://go.xovera.io/",
    body: "A whitelabel marketing and sales platform on GoHighLevel, configured and run by us.",
  },
];

const platformJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `https://www.xovera.io${AU_ADS_PATH}#service`,
      name: "Facebook & Instagram ads management for Australian businesses",
      serviceType: "Meta ads management",
      url: `https://www.xovera.io${AU_ADS_PATH}`,
      areaServed: { "@type": "Country", name: "Australia" },
      description: managedService.body,
      provider: { "@type": "Organization", name: "Xovera", url: "https://www.xovera.io" },
    },
    ...products.map((p) => ({
      "@type": "SoftwareApplication",
      name: p.name,
      url: p.href,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: p.body,
      publisher: { "@type": "Organization", name: "Xovera" },
      offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
    })),
  ],
};

export function Platform() {
  return (
    <Section id="platform" bare className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(platformJsonLd) }}
      />
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <SectionEyebrow>What we run for you</SectionEyebrow>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-[32px]">
            Managed Meta ads, plus the system{" "}
            <span className="text-gradient">that books the appointment.</span>
          </h2>
        </div>
        <p className="hidden max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground md:block">
          Start with managed Facebook and Instagram ads, backed by the landing
          page, follow-up and booking that turn clicks into appointments.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <li className="animate-fade-in-up">
          <Link href={managedService.href} className="group block h-full">
            <div className="gradient-border h-full rounded-lg transition-smooth group-hover:-translate-y-0.5 group-hover:shadow-glow-soft">
              <div className="flex h-full flex-col rounded-lg bg-card p-6 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-tight text-foreground">
                      {managedService.name}
                    </h3>
                    <div className="mt-1 font-mono text-[11px] tracking-wide text-primary-glow">
                      {managedService.label}
                    </div>
                  </div>
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-smooth group-hover:translate-x-0.5 group-hover:border-primary/60 group-hover:text-primary">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </div>

                <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
                  {managedService.body}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary">
                  {managedService.cta}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </div>
            </div>
          </Link>
        </li>

        {products.map((p, i) => (
          <li
            key={p.name}
            className="animate-fade-in-up"
            style={{ animationDelay: `${(i + 1) * 70}ms` }}
          >
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group block h-full"
            >
              <div className="gradient-border h-full rounded-lg transition-smooth group-hover:-translate-y-0.5 group-hover:shadow-glow-soft">
                <div className="flex h-full flex-col rounded-lg bg-card p-6 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[18px] font-semibold tracking-tight text-foreground">
                        {p.name}
                      </h3>
                      <div className="mt-1 font-mono text-[11px] tracking-wide text-primary-glow">
                        {p.domain}
                      </div>
                    </div>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-primary/60 group-hover:text-primary">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </div>

                  <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
