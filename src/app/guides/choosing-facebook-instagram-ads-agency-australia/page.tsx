import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/guides/GuideShell";

const PAGE_URL =
  "https://www.xovera.io/guides/choosing-facebook-instagram-ads-agency-australia";
const TITLE =
  "How to Choose a Facebook & Instagram Ads Agency in Australia | Xovera";
const DESCRIPTION =
  "Choosing a Facebook or Instagram ads agency in Australia? Check account ownership, contracts, reporting and red flags before you sign.";
const H1 = "How to Choose a Facebook & Instagram Ads Agency in Australia";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Xovera",
    type: "article",
    locale: "en_AU",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const faqs = [
  {
    q: "Is a Facebook ads agency different from a Meta ads agency?",
    a: "Usually not. Meta owns Facebook and Instagram, so Facebook ads, Instagram ads and Meta ads generally refer to ads run through Meta's advertising tools.",
  },
  {
    q: "Should I own my Facebook ad account?",
    a: "As a general rule, yes. Keeping the ad account in your own business portfolio and giving the agency partner access makes it easier to keep your history and data if you change providers.",
  },
  {
    q: "What's a good cost per lead?",
    a: "It depends on your industry, offer, location and budget, so there's no single figure. Compare cost per lead alongside lead quality and cost per booked appointment.",
  },
  {
    q: "Can an agency guarantee results?",
    a: "Be cautious with guarantees. Results depend on your offer, market, budget and how quickly leads are followed up. The ACCC says claims must be accurate and based on reasonable grounds.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: H1,
    description: DESCRIPTION,
    url: PAGE_URL,
    inLanguage: "en-AU",
    author: { "@type": "Organization", name: "Xovera", url: "https://www.xovera.io" },
    publisher: { "@type": "Organization", name: "Xovera", url: "https://www.xovera.io" },
    mainEntityOfPage: PAGE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.xovera.io" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.xovera.io/guides" },
      { "@type": "ListItem", position: 3, name: H1, item: PAGE_URL },
    ],
  },
];

export default function ChoosingAgencyGuidePage() {
  return (
    <GuideShell title={H1} description={DESCRIPTION} path="/guides/choosing-facebook-instagram-ads-agency-australia" jsonLd={jsonLd}>
      <p>
        If you&rsquo;re looking for help with Facebook and Instagram ads, you
        might search for a &ldquo;Facebook ads agency&rdquo;, &ldquo;Instagram
        ads help&rdquo;, &ldquo;Meta ads management&rdquo; or a &ldquo;paid
        social agency&rdquo;. These usually mean much the same thing: someone
        to plan, run and improve your ads on Meta&rsquo;s platforms.
      </p>
      <p>
        Picking the right agency is harder than comparing prices. Two agencies
        can charge similar fees and deliver very different outcomes, because
        what happens after someone clicks your ad matters as much as the ad
        itself. This guide covers what to check before you sign: scope,
        ownership, contracts, reporting, red flags and whether you need
        someone to run ads only or to look after the whole path through to a
        booked appointment.
      </p>

      <h2>What a Meta ads agency actually does</h2>
      <p>Most Meta ads agencies handle some or all of the following:</p>
      <ul>
        <li>
          <strong>Strategy:</strong> agreeing on the goal (enquiries, bookings,
          sales), the offer and the audience.
        </li>
        <li>
          <strong>Campaign setup:</strong> building campaigns, ad sets and ads
          in Meta Ads Manager, and setting up tracking.
        </li>
        <li>
          <strong>Creative:</strong> writing ad copy and producing images or
          video, or working with material you supply.
        </li>
        <li>
          <strong>Optimisation:</strong> adjusting budgets, audiences and
          creative based on results.
        </li>
        <li>
          <strong>Reporting:</strong> sending regular updates on spend and
          results.
        </li>
      </ul>
      <p>
        Ask each agency to list exactly what&rsquo;s included and what&rsquo;s
        extra. Creative production, landing pages, CRM setup and lead
        follow-up are common extras, or they&rsquo;re left to you.
      </p>

      <h2>Where agency responsibility often stops too early</h2>
      <p>
        A common setup is that the agency runs the ads and reports on leads,
        and your team is left to chase those leads. If leads arrive through a
        Meta instant form and nobody connects the form to your CRM, they can
        sit in Meta until someone downloads them. Meta says instant form leads
        are available to download for up to 90 days after submission, and
        recommends downloading them often or using a CRM so you don&rsquo;t
        lose access.
      </p>
      <p>
        That doesn&rsquo;t make ads-only agencies a bad choice. It does mean
        you should be clear about who is responsible for each step after the
        enquiry: getting the lead to the right person, replying quickly,
        following up, booking the appointment and recording the outcome. If
        nobody owns those steps, cheap leads can still turn into few bookings.
        If you want one team{" "}
        <Link href="/facebook-instagram-ads-australia">
          managing the ads and the follow-up together
        </Link>
        , that is a different scope from ads-only management.
      </p>

      <h2>Who should own your ad account and assets</h2>
      <p>
        As a general rule, your business should own its core Meta assets, and
        the agency should be given access to work on them. Those assets are:
      </p>
      <ul>
        <li>your business portfolio (formerly Business Manager)</li>
        <li>your ad account</li>
        <li>your Facebook Page and Instagram account</li>
        <li>your pixel or dataset</li>
        <li>your lead forms and lead data</li>
      </ul>
      <p>
        Meta&rsquo;s tools are built for this arrangement. A business portfolio
        holds an organisation&rsquo;s Pages, Instagram profiles and ad
        accounts. Meta&rsquo;s developer documentation says most marketing
        companies won&rsquo;t need to claim ad accounts from their clients, and
        describes how one business can request access to assets another
        business owns, with specific permissions. The owner can also remove
        that access later.
      </p>
      <p>Questions worth asking:</p>
      <ul>
        <li>
          Will the ad account sit in our business portfolio, with you added as
          a partner?
        </li>
        <li>
          Who pays Meta? Paying Meta directly from your own ad account makes
          spend easy to see and keeps billing in your hands.
        </li>
        <li>
          If we part ways, what do we keep: the ad account, campaign history,
          pixel data, audiences, creative files, landing pages and CRM
          records?
        </li>
        <li>Are any landing pages or domains registered in your name rather than ours?</li>
      </ul>
      <p>
        Some agencies run ads from their own accounts. That isn&rsquo;t
        automatically wrong, but it can make it harder to take your history
        with you, so get the exit terms in writing.
      </p>

      <h2>Contracts, lock-ins and your protections as a small business</h2>
      <p>
        Agency contracts vary. Some are month-to-month, some have a minimum
        term, and some have notice periods or exit fees. None of these is
        automatically a problem. What matters is that you understand them
        before you sign.
      </p>
      <p>
        The ACCC advises reading and understanding contract terms before
        accepting them, and getting legal advice if something isn&rsquo;t
        clear. Australian law also protects small businesses from unfair terms
        in standard form contracts. The ACCC explains that since 9 November
        2023, proposing, using or relying on unfair terms in standard form
        contracts is banned and penalties apply. For contracts made or varied
        from that date, a small business is covered if it has fewer than 100
        employees or makes less than $10 million in annual turnover. The
        ACCC&rsquo;s examples of terms that may be unfair include terms that
        let one party, but not the other, end the contract, and terms that
        penalise one party, but not the other, for ending it. Only a court can
        decide whether a term is unfair.
      </p>
      <p>Before signing, check:</p>
      <ul>
        <li>the minimum term and notice period</li>
        <li>any fees for ending early</li>
        <li>whether the agency can change fees or scope during the term</li>
        <li>what happens to your accounts, data and creative when the contract ends</li>
        <li>whether ad spend is separate from the management fee, and whether it&rsquo;s marked up</li>
      </ul>
      <p>
        Misleading promises matter too. The ACCC says claims about products or
        services must be accurate, truthful and based on reasonable grounds,
        and that a business must be able to prove claims it advertises. Treat
        &ldquo;guaranteed leads&rdquo; or &ldquo;guaranteed ROI&rdquo; promises
        with caution, and ask what evidence sits behind any result an agency
        quotes.
      </p>
      <p className="note">
        This section is general information, not legal advice. Check the
        current ACCC guidance and get advice if a contract term is unclear.
      </p>

      <h2>Reporting that goes beyond vanity metrics</h2>
      <p>
        Reach, impressions, clicks and click-through rate tell you whether
        people saw and engaged with your ads. They don&rsquo;t tell you
        whether the ads produced customers.
      </p>
      <p>More useful measures for a lead-generation business include:</p>
      <ul>
        <li>
          <strong>Cost per lead (CPL):</strong> ad spend divided by leads.
          Useful, but a low CPL can hide poor-quality leads.
        </li>
        <li>
          <strong>Contact rate:</strong> the share of leads your team actually
          reached.
        </li>
        <li>
          <strong>Qualified lead rate:</strong> the share of leads that fit
          what you offer.
        </li>
        <li>
          <strong>Booked appointments:</strong> how many leads booked a time.
        </li>
        <li>
          <strong>Show rate:</strong> how many booked appointments actually
          happened.
        </li>
        <li>
          <strong>Cost per booked appointment:</strong> ad spend divided by
          booked appointments. This is often the most useful single number.
        </li>
        <li>
          <strong>Customers and revenue from ads:</strong> where you can track
          them.
        </li>
      </ul>
      <p>
        Ask any agency whether it can report on booked appointments and sales,
        not just leads. That usually depends on leads being tracked in a CRM
        and outcomes being recorded, so it&rsquo;s also a test of how well the
        follow-up side is set up. For the steps after the enquiry, see{" "}
        <Link href="/guides/meta-ad-enquiry-to-booked-appointment">
          how to turn Meta ad enquiries into booked appointments
        </Link>
        .
      </p>

      <h2>Red flags to watch for</h2>
      <ul>
        <li>Guaranteed results, lead numbers or returns.</li>
        <li>Reluctance to give you ownership of, or admin access to, your ad account and Page.</li>
        <li>Reports that focus on reach, impressions or clicks, with no view of leads, bookings or sales.</li>
        <li>No clear answer on who follows up leads, or how quickly.</li>
        <li>Vague scope: &ldquo;we&rsquo;ll manage your ads&rdquo; without saying what&rsquo;s included.</li>
        <li>Long lock-ins with one-sided exit terms.</li>
        <li>Case studies with no detail on what was measured or over what period.</li>
      </ul>

      <h2>Questions to ask before you sign</h2>
      <ol>
        <li>What exactly is included in the monthly fee, and what costs extra?</li>
        <li>Who will actually work on our account, and how experienced are they with businesses like ours?</li>
        <li>Will our ad account and Page stay in our business portfolio?</li>
        <li>Who pays Meta, and is ad spend marked up?</li>
        <li>Who writes and produces the creative, and how often is it refreshed?</li>
        <li>Where do leads go after someone enquires, and how quickly does someone respond?</li>
        <li>Do you build landing pages? If so, who owns them?</li>
        <li>Do you set up or connect a CRM, and which one?</li>
        <li>What will you report on, and how often?</li>
        <li>Can you report on booked appointments, not just leads?</li>
        <li>What are the minimum term, notice period and exit fees?</li>
        <li>If we leave, what do we keep?</li>
      </ol>

      <h2>Ads only, or the whole path from ad to booked appointment?</h2>
      <h3>When ads-only management can be enough</h3>
      <p>Ads-only management can work well if you already have:</p>
      <ul>
        <li>a landing page or instant form that brings in suitable enquiries</li>
        <li>someone who replies to new leads quickly, including outside business hours if that&rsquo;s when enquiries arrive</li>
        <li>a reliable way to follow up leads who don&rsquo;t respond the first time</li>
        <li>an easy way for leads to book</li>
        <li>a CRM or system that records what happened to each lead</li>
      </ul>
      <p>In that case, an agency that focuses on ads and creative may be all you need.</p>

      <h3>When an end-to-end setup is worth considering</h3>
      <p>If your ads bring in leads but few of them book, the problem may not be the ads. Common gaps include:</p>
      <ul>
        <li>a landing page that doesn&rsquo;t match the ad or make the next step clear</li>
        <li>leads sitting in Meta or a spreadsheet</li>
        <li>slow replies</li>
        <li>no follow-up after the first attempt</li>
        <li>bookings that depend on back-and-forth messages</li>
        <li>no record of which campaigns produced appointments</li>
      </ul>
      <p>
        An end-to-end provider takes responsibility for the ads, the landing
        page, lead follow-up, booking and the CRM, and reports on the whole
        path. The trade-off is that you&rsquo;re relying on one provider for
        more of your sales process, so ownership, access and exit terms matter
        even more. Xovera&rsquo;s Australian offer is{" "}
        <Link href="/facebook-instagram-ads-australia">
          Facebook and Instagram ads management that includes follow-up and booking
        </Link>
        .
      </p>

      <h3>Where the CRM fits (including GoHighLevel)</h3>
      <p>
        A CRM is where leads, conversations and bookings are recorded. Some
        businesses already use one, such as HubSpot. Others use{" "}
        <a
          href="https://www.gohighlevel.com/?fp_ref=hlnetwork&fp_sid=guide-choosing-meta-agency-au"
          rel="sponsored noopener noreferrer"
          target="_blank"
        >
          GoHighLevel
        </a>
        , which combines CRM, messaging, booking and automation. The brand
        matters less than whether every lead lands in one place, someone
        responds quickly, and outcomes are recorded so you can see which ads
        produced bookings.
      </p>
      <p>
        Xovera manages Facebook and Instagram ads for Australian businesses
        and looks after the landing page, lead follow-up, booking and CRM that
        turn enquiries into booked appointments. You can{" "}
        <Link href="/facebook-instagram-ads-australia">
          see how Xovera connects Meta ads, follow-up and CRM
        </Link>
        .
      </p>
      <p className="note">
        Disclosure: this guide contains an affiliate link to GoHighLevel,
        meaning Xovera may earn a commission at no extra cost to you if you
        sign up.
      </p>

      <h2>A simple way to compare agencies</h2>
      <p>Score each agency on the same points:</p>
      <table>
        <thead>
          <tr>
            <th>Area</th>
            <th>What to check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Scope</td>
            <td>Ads, creative, landing page, follow-up, booking, CRM: what&rsquo;s included?</td>
          </tr>
          <tr>
            <td>Ownership</td>
            <td>Do you own the ad account, Page, pixel, landing pages and data?</td>
          </tr>
          <tr>
            <td>Follow-up</td>
            <td>Who responds to leads, and how quickly?</td>
          </tr>
          <tr>
            <td>Reporting</td>
            <td>Does it cover booked appointments and cost per booking?</td>
          </tr>
          <tr>
            <td>Contract</td>
            <td>Minimum term, notice, exit fees, price changes</td>
          </tr>
          <tr>
            <td>Evidence</td>
            <td>Are claimed results explained and supported?</td>
          </tr>
        </tbody>
      </table>
      <p>
        If you&rsquo;d like to see how a setup that covers the ads, landing
        page, follow-up, booking and CRM works, see{" "}
        <Link href="/facebook-instagram-ads-australia">
          our Facebook &amp; Instagram ads management for Australian businesses
        </Link>
        .
      </p>

      <h2>Frequently asked questions</h2>
      {faqs.map((faq) => (
        <div key={faq.q}>
          <h3>{faq.q}</h3>
          <p>{faq.a}</p>
        </div>
      ))}

      <h2>Sources</h2>
      <p>All accessed 23 December 2026.</p>
      <ol>
        <li>
          Meta Business Help Centre,{" "}
          <a href="https://en-gb.facebook.com/business/help/1526849577619206" rel="noopener noreferrer" target="_blank">
            About expired leads
          </a>
          . Instant form leads can be downloaded for up to 90 days after submission.
        </li>
        <li>
          Meta Business Help Centre,{" "}
          <a href="https://en-gb.facebook.com/business/help/1710077379203657" rel="noopener noreferrer" target="_blank">
            How to create a business portfolio in Meta Business Suite
          </a>
          .
        </li>
        <li>
          Meta for Developers,{" "}
          <a href="https://developers.facebook.com/docs/marketing-api/business-asset-management/guides/ad-accounts" rel="noopener noreferrer" target="_blank">
            Ad Accounts
          </a>
          .
        </li>
        <li>
          Meta for Developers,{" "}
          <a href="https://developers.facebook.com/docs/marketing-api/business-asset-management/guides/business-to-business" rel="noopener noreferrer" target="_blank">
            Business-to-Business Functions
          </a>
          .
        </li>
        <li>
          ACCC,{" "}
          <a href="https://www.accc.gov.au/business/selling-products-and-services/unfair-contract-terms" rel="noopener noreferrer" target="_blank">
            Contracts
          </a>
          , including unfair contract terms.
        </li>
        <li>
          ACCC,{" "}
          <a href="https://www.accc.gov.au/business/advertising-and-promotions/false-or-misleading-claims" rel="noopener noreferrer" target="_blank">
            False or misleading claims
          </a>
          .
        </li>
      </ol>
    </GuideShell>
  );
}
