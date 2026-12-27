import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MetaPixel } from "@/components/MetaPixel";
import { GoogleTag } from "@/components/GoogleTag";
import { Clarity } from "@/components/Clarity";
import { ChatWidget } from "@/components/ChatWidget";
import { ChatPromptGuard } from "@/components/ChatPromptGuard";
import { OrganicFunnelTracker } from "@/components/OrganicFunnelTracker";
import { buildMeasurementBootstrap } from "@/lib/measurementBootstrap";
import "./globals.css";

const SITE_URL = "https://www.xovera.io";
const TITLE = "Xovera — AI Receptionist & Ads That Book Appointments";
const DESCRIPTION =
  "Meta ads, landing pages, and an AI receptionist on one accountable system. Xovera answers every call, qualifies the lead, and books the appointment 24/7.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  applicationName: "Xovera",
  authors: [{ name: "Xovera" }],
  generator: "Next.js",
  keywords: [
    "Xovera",
    "Xovera AI",
    "Xovera Go",
    "Meta ads management",
    "AI receptionist",
    "agentic AI",
    "appointment booking AI",
    "GoHighLevel whitelabel",
    "HubSpot integration",
    "service business marketing",
    "med spa marketing",
    "dental marketing",
    "lead response automation",
    "missed call rescue",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Xovera — Booked appointments, end-to-end.",
    description:
      "Revenue architecture for appointment-driven service businesses. Meta ads + landing pages + Xovera AI on one accountable system.",
    url: SITE_URL,
    siteName: "Xovera",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xovera — Booked appointments, end-to-end.",
    description:
      "Meta ads, landing pages, and Xovera AI on one accountable system.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#070708" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('vx-theme');var sys=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';var t=(s==='light'||s==='dark')?s:sys;var d=document.documentElement;d.classList.toggle('dark',t==='dark');d.classList.toggle('light',t==='light');d.style.colorScheme=t;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

// Google Tag Manager and GA4, host-scoped. The bootstrap below sets Consent
// Mode v2 defaults, pushes sanitised page_location / page_referrer, and loads
// GTM-MZJFTGNK plus G-N0LDZ5R7CM only on Xovera hosts (www.xovera.io,
// xovera.io, start.xovera.io). voxility.ai serves this same HTML and must not
// load those Xovera tags. See src/lib/measurementBootstrap.ts.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MZJFTGNK";
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-N0LDZ5R7CM";

const measurementBootstrap = buildMeasurementBootstrap(GTM_ID, GA4_ID);

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Xovera",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/xovera-color.svg`,
  description:
    "Xovera is a global revenue-architecture company for appointment-driven service businesses. We bundle Meta ads, landing pages, and the Xovera AI conversational + agentic platform into one accountable system from ad click to booked appointment.",
  brand: {
    "@type": "Brand",
    name: "Xovera",
  },
  sameAs: [
    "https://app.xovera.io",
    "https://go.xovera.io",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hello@xovera.io",
    availableLanguage: ["English"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Xovera",
  url: SITE_URL,
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Xovera",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-US"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <script dangerouslySetInnerHTML={{ __html: measurementBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* GTM <noscript> iframe removed: it cannot be host-scoped, and the
            published container has no tags that need it. */}
        {children}
        <MetaPixel />
        <GoogleTag />
        <Clarity />
        <ChatWidget />
        <ChatPromptGuard />
        <OrganicFunnelTracker />
      </body>
    </html>
  );
}
