import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  LayoutTemplate,
  Megaphone,
  MessageSquareText,
} from "lucide-react";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/sections/CTA";
import { StickyAuCta } from "@/components/sections/StickyAuCta";
import { AuLocale } from "@/components/AuLocale";
import { GUIDES } from "@/lib/guides";
import {
  Section,
  SectionEyebrow,
  SectionHeading,
  SectionLede,
} from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import {
  AU_CONTRACT_MARKETING_ANSWER,
  AU_OFFER_SUMMARY,
} from "@/lib/offer";
import {
  Card,
  CardBody,
  CardEyebrow,
  CardIcon,
  CardTitle,
} from "@/components/ui/Card";

const PAGE_URL = "https://www.xovera.io/facebook-instagram-ads-australia";
const TITLE = "Facebook & Instagram Ads Management Australia | Xovera";
const DESCRIPTION =
  "Managed Facebook and Instagram ads for Australian service businesses, with the landing page, instant follow-up and booking that turn enquiries into booked appointments.";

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

const steps = [
  {
    icon: Megaphone,
    eyebrow: "01 · Advertise",
    title: "Facebook & Instagram ads, managed for you.",
    body: "We plan, create, launch and manage your Meta campaigns for Facebook and Instagram, and keep refining them against the enquiries and bookings they produce.",
    bullets: [
      "Campaign strategy and ad creative",
      "Ongoing optimisation",
      "Ad spend paid to Meta directly from your own ad account",
    ],
  },
  {
    icon: LayoutTemplate,
    eyebrow: "02 · Convert",
    title: "A landing page built for the offer.",
    body: "Your ads send people to a landing page written and built around one clear offer, so more clicks turn into enquiries.",
    bullets: [
      "One offer, one clear next step",
      "Built for mobile",
      "Connected straight to follow-up",
    ],
  },
  {
    icon: MessageSquareText,
    eyebrow: "03 · Follow up",
    title: "Instant follow-up on every new lead.",
    body: "New enquiries get a fast response, and follow-up continues until they book or opt out, including outside business hours.",
    bullets: [
      "Immediate response to new enquiries",
      "Follow-up until booked or opted out",
      "Every lead kept in one CRM",
    ],
  },
  {
    icon: CalendarCheck,
    eyebrow: "04 · Book",
    title: "Booking and reminders.",
    body: "Leads can book a time themselves, and automatic reminders help them show up.",
    bullets: [
      "Self-serve booking",
      "Automatic reminders",
      "Bookings recorded in the CRM",
    ],
  },
];

const included = [
  "Meta ads management for Facebook and Instagram: strategy, creative, launch and optimisation",
  "A landing page built around your offer",
  "Instant lead follow-up",
  "Online booking and automatic reminders",
  "CRM setup so every lead, conversation and booking sits in one pipeline",
  "Reporting that ties ad spend to leads and booked appointments",
];

const faqs = [
  {
    q: "Which ad platforms do you manage?",
    a: "This service covers Meta ads on Facebook and Instagram.",
  },
  {
    q: "Is ad spend included?",
    a: "No. You pay Meta directly from your own ad account, so the ad account stays yours.",
  },
  {
    q: "What happens after someone clicks an ad?",
    a: "They land on a page built for your offer. When they enquire, they get an instant follow-up, can book a time themselves, and receive reminders. Every lead, conversation and booking is kept in one CRM.",
  },
  {
    q: "Which CRM do you use?",
    a: "We usually build and run the follow-up and booking in a GoHighLevel CRM, set up and maintained for you. If you already use HubSpot, we can work with that instead.",
  },
  {
    q: "How much does it cost?",
    a: `${AU_OFFER_SUMMARY} Ad spend is separate and paid to Meta from your own ad account. We'll confirm the exact scope on the strategy call.`,
  },
  {
    q: "How does the contract work?",
    a: AU_CONTRACT_MARKETING_ANSWER,
  },
  {
    q: "Do you guarantee results?",
    a: "No. Results vary with your offer, market, budget and how quickly leads are followed up.",
  },
  {
    q: "How do we get started?",
    a: "Send a few details through the form on this page. After a successful enquiry you can pick a time on the strategy-call calendar. If the calendar is unavailable, someone senior will still get in touch.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Facebook & Instagram ads management for Australian businesses",
  serviceType: "Meta ads management",
  url: PAGE_URL,
  description: DESCRIPTION,
  areaServed: { "@type": "Country", name: "Australia" },
  provider: { "@type": "Organization", name: "Xovera", url: "https://www.xovera.io" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.xovera.io" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Facebook & Instagram ads Australia",
      item: PAGE_URL,
    },
  ],
};

export default function FacebookInstagramAdsAustraliaPage() {
  return (
    <>
      <AuLocale />
      <Nav />
      <main className="pb-24 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([serviceJsonLd, faqJsonLd, breadcrumbJsonLd]),
          }}
        />

        {/* Hero */}
        <Section bare className="pb-16 pt-32 md:pb-24 md:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">Facebook &amp; Instagram ads Australia</span>
          </nav>
          <SectionEyebrow>Managed Meta ads · Australia</SectionEyebrow>
          <h1
            className="max-w-[18ch] text-balance font-semibold tracking-tight text-foreground"
            style={{
              fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            Facebook &amp; Instagram ads management{" "}
            <span className="text-gradient">for Australian businesses</span>
          </h1>
          <p className="mt-7 max-w-[60ch] text-balance text-lg leading-relaxed text-muted-foreground md:text-[21px]">
            Xovera manages your Meta ads on Facebook and Instagram, then looks
            after what happens next: the landing page, instant follow-up and
            booking that turn enquiries into booked appointments.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <div className="conic-border inline-flex rounded-md">
              <Button variant="hero" size="xl" href="#contact" data-cta="au-ads-hero-strategy-call">
                Book a 30-min strategy call
              </Button>
            </div>
            <Button variant="glass" size="xl" href="#how-it-works">
              See how it works
            </Button>
          </div>
          <p className="mt-5 text-[14px] text-muted-foreground">
            {AU_OFFER_SUMMARY} Ad spend is separate and paid to Meta directly
            from your own ad account.
          </p>
        </Section>

        <div className="letterbox-divider" aria-hidden />

        {/* Problem */}
        <Section>
          <div className="max-w-[680px]">
            <SectionEyebrow>The gap</SectionEyebrow>
            <SectionHeading>
              Clicks are only half the job.{" "}
              <span className="text-gradient">Follow-up is the other half.</span>
            </SectionHeading>
            <SectionLede>
              An ad can bring in the enquiry, but if the landing page is vague,
              the reply is slow or booking is hard, that spend doesn&rsquo;t
              become appointments. We run the ads and the steps after the click
              as one system, so nothing is lost in the handover.
            </SectionLede>
          </div>
        </Section>

        {/* How it works */}
        <Section id="how-it-works">
          <div className="mb-12 max-w-[680px]">
            <SectionEyebrow>How it works</SectionEyebrow>
            <SectionHeading>
              From ad click{" "}
              <span className="text-gradient">to booked appointment.</span>
            </SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.title}>
                  <CardIcon>
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </CardIcon>
                  <CardEyebrow>{s.eyebrow}</CardEyebrow>
                  <CardTitle>{s.title}</CardTitle>
                  <CardBody>{s.body}</CardBody>
                  <ul className="mt-6 space-y-2.5 border-t border-border/50 pt-5">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-[13px] text-foreground/85"
                      >
                        <ArrowRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-primary"
                          strokeWidth={2.25}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </Section>

        {/* What's included */}
        <Section>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionEyebrow>What&rsquo;s included</SectionEyebrow>
              <SectionHeading>
                The ads, and everything{" "}
                <span className="text-gradient">that turns them into bookings.</span>
              </SectionHeading>
              <SectionLede>
                One team is accountable for the whole path, so there&rsquo;s no
                finger-pointing between an ads agency and whoever handles
                follow-up.
              </SectionLede>
            </div>
            <ul className="space-y-4 lg:col-span-7">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border/50 bg-card p-4 text-[15px] text-foreground/90 shadow-card"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.25} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section>
          <div className="mb-10 max-w-[680px]">
            <SectionEyebrow>Before you enquire</SectionEyebrow>
            <SectionHeading>
              Two guides for{" "}
              <span className="text-gradient">Australian businesses.</span>
            </SectionHeading>
            <SectionLede>
              Use these if you are comparing agencies, or if Meta leads are
              arriving but not enough of them book.
            </SectionLede>
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="group block h-full">
                  <Card>
                    <CardEyebrow>{guide.intent}</CardEyebrow>
                    <CardTitle>{guide.title}</CardTitle>
                    <CardBody>{guide.description}</CardBody>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* FAQ */}
        <Section id="faq">
          <div className="mb-10 max-w-[680px]">
            <SectionEyebrow>Questions</SectionEyebrow>
            <SectionHeading>Common questions.</SectionHeading>
          </div>
          <div className="max-w-[820px] space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-border/50 bg-card p-5 shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium tracking-tight text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="mt-0.5 shrink-0 text-2xl font-light leading-none text-primary transition-smooth group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3.5 max-w-[68ch] text-[15.5px] leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Section>

        <div className="letterbox-divider" aria-hidden />

        {/* Existing homepage contact form (id="contact") */}
        <CTA />
      </main>
      <Footer />
      <StickyAuCta />
    </>
  );
}
