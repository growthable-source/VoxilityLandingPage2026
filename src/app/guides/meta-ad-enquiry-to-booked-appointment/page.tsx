import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/guides/GuideShell";

const PAGE_URL =
  "https://www.xovera.io/guides/meta-ad-enquiry-to-booked-appointment";
const TITLE =
  "After a Meta Ad Enquiry: Turn Facebook & Instagram Leads into Booked Appointments | Xovera";
const DESCRIPTION =
  "Getting Facebook and Instagram leads but few bookings? Follow-up, booking, Spam Act basics, sending outcomes back to Meta and what to measure at each step.";
const H1 =
  "After a Meta Ad Enquiry: How to Turn Facebook & Instagram Leads into Booked Appointments";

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
    q: "Why aren't my Facebook leads booking?",
    a: "Common reasons include leads not reaching the right person, slow first replies, little follow-up after the first attempt, difficult booking, and leads who weren't a good fit to begin with. Measuring each stage shows where leads are lost.",
  },
  {
    q: "Are instant form leads worse than landing page leads?",
    a: "Not necessarily. Instant forms are easy to submit, which can bring more leads, including some less serious ones. Higher intent forms add a review step. Compare options on booked appointments and cost per booking.",
  },
  {
    q: "Can I send SMS follow-ups to people who filled in my form?",
    a: "It depends on consent and the content of the message. Under the Spam Act, marketing messages need consent, must identify the sender and must include an easy way to unsubscribe. Get advice if you're unsure.",
  },
  {
    q: "Should I send booking outcomes back to Meta?",
    a: "It can help Meta optimise for better leads, particularly with instant form lead ads, if your lead volume and setup meet Meta's guidelines.",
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

export default function MetaEnquiryGuidePage() {
  return (
    <GuideShell
      title={H1}
      description={DESCRIPTION}
      path="/guides/meta-ad-enquiry-to-booked-appointment"
      jsonLd={jsonLd}
    >
      <p>
        Getting leads from Facebook or Instagram ads is only part of the job.
        If leads come in but few book, the cause is often somewhere between
        the enquiry and the appointment: the lead isn&rsquo;t passed on
        quickly, the first reply is slow, follow-up stops after one attempt,
        or booking takes too much effort.
      </p>
      <p>
        This guide walks through that journey step by step. It covers where
        leads come from, how they reach your team, how to follow up within
        Australian rules, how to get leads booked, and how to measure each
        stage so you can see where enquiries are lost. If you are still
        choosing a provider, start with{" "}
        <Link href="/guides/choosing-facebook-instagram-ads-agency-australia">
          how to choose a Facebook and Instagram ads agency in Australia
        </Link>
        .
      </p>

      <h2>The journey from enquiry to booked appointment</h2>
      <p>For most service businesses, a Meta ad enquiry goes through these stages:</p>
      <ol>
        <li>
          <strong>Enquiry:</strong> someone submits an instant form on Facebook
          or Instagram, fills in a form on your landing page, or sends a
          message.
        </li>
        <li>
          <strong>Capture:</strong> the lead reaches your CRM or the person who
          follows up.
        </li>
        <li>
          <strong>First response:</strong> someone replies by SMS, call or
          email.
        </li>
        <li>
          <strong>Qualification:</strong> you confirm the person is a fit and
          interested.
        </li>
        <li>
          <strong>Booking:</strong> the lead books an appointment or call.
        </li>
        <li>
          <strong>Attendance:</strong> the lead turns up.
        </li>
        <li>
          <strong>Outcome:</strong> the appointment becomes a customer, or
          doesn&rsquo;t.
        </li>
      </ol>
      <p>Each stage loses some leads. Measuring each one shows you where the biggest losses are.</p>

      <h2>Instant forms or landing pages?</h2>
      <p>
        Meta lead ads can use instant forms, which open inside Facebook or
        Instagram. Meta offers different instant form types:
      </p>
      <ul>
        <li>
          <strong>More volume</strong> is the default. Meta describes it as
          making it easy to submit quickly on mobile, and designed to generate
          a larger number of leads.
        </li>
        <li>
          <strong>Higher intent</strong> adds a note under the contact fields
          that your business may follow up, and a review screen where people
          confirm their details. Meta says this helps you receive more
          intentional submissions, and suggests it may make more sense if each
          lead needs follow-up or further qualification. Higher intent forms
          are only delivered to Facebook Feed and Instagram feed on mobile.
        </li>
        <li>
          <strong>Rich creative</strong> allows more design and context, such
          as colours, images and extra text.
        </li>
      </ul>
      <p>
        A landing page on your own website gives you more room to explain the
        offer, answer common questions and set expectations before someone
        enquires. It takes more effort to build and needs to load quickly on a
        phone. Xovera builds{" "}
        <Link href="/facebook-instagram-ads-australia">
          landing pages built around a single offer
        </Link>{" "}
        as part of its Australian ads service.
      </p>
      <p>
        Neither option is always better. A sensible approach is to compare
        them on what happens after the enquiry: how many leads are reached,
        qualified and booked, and the cost per booked appointment, not just
        cost per lead.
      </p>
      <p>
        If you use instant forms, make sure leads are sent to your CRM
        automatically. Meta says instant form leads can be downloaded for up
        to 90 days after submission, and recommends downloading often or using
        a CRM to avoid losing access.
      </p>

      <h2>Getting every lead into one place</h2>
      <p>
        Leads can arrive from instant forms, landing pages, messages and
        calls. If they land in different places, some get missed and nobody
        can say how many were actually followed up.
      </p>
      <p>
        Meta&rsquo;s developer documentation describes ways to send lead ads
        into a CRM, including CRM partner integrations and real-time updates
        through webhooks, and Meta Business Suite has a Leads Centre where you
        can assign owners and move leads through stages.
      </p>
      <p>
        A simple check: pick a recent week, count the leads Meta reports, and
        count the leads that reached your CRM or follow-up list. If the
        numbers don&rsquo;t match, find out where the difference went.
      </p>

      <h2>Following up: speed, channels and cadence</h2>
      <p>
        How quickly and how consistently you follow up affects whether a lead
        books. Many people enquire with several businesses, or forget they
        enquired if nobody gets back to them soon.
      </p>
      <p>Practical steps:</p>
      <ul>
        <li>
          <strong>Reply quickly.</strong> Agree on a target response time for
          your team and measure it.
        </li>
        <li>
          <strong>Use more than one channel.</strong> A short SMS, a phone
          call and an email can work together, as long as each is allowed
          under the consent and privacy rules below.
        </li>
        <li>
          <strong>Plan the follow-up.</strong> Decide in advance how many
          attempts you&rsquo;ll make, over how many days, and when you&rsquo;ll
          stop.
        </li>
        <li>
          <strong>Make booking easy.</strong> Include a booking link or offer
          specific times.
        </li>
        <li>
          <strong>Cover after-hours enquiries.</strong> Decide what happens to
          leads that arrive at night or on weekends.
        </li>
      </ul>
      <p>
        If you want that handled as part of the ads service, Xovera offers{" "}
        <Link href="/facebook-instagram-ads-australia">
          instant follow-up on every new Meta lead
        </Link>
        .
      </p>

      <h3>SMS and email follow-up and the Spam Act</h3>
      <p>
        In Australia, marketing emails and SMS are covered by the Spam Act
        2003. The ACMA says that if you send marketing messages or emails, or
        someone sends them for you, you must first have consent from the
        person receiving them. Messages must identify you as the sender,
        include your contact details and make it easy to unsubscribe.
      </p>
      <p>Key points from the ACMA:</p>
      <ul>
        <li>
          <strong>Express consent</strong> means the person knows and accepts
          they&rsquo;ll receive marketing from you, for example by filling in
          a form or ticking a box. The ACMA describes this as best practice
          and recommends keeping a record of who consented, when and how.
          It&rsquo;s up to you to prove consent.
        </li>
        <li>
          <strong>Inferred consent</strong> only applies in limited
          circumstances, usually an ongoing relationship where the marketing
          relates to that relationship. The ACMA says it isn&rsquo;t as
          reliable as express consent.
        </li>
        <li>
          <strong>Unsubscribe:</strong> requests must be honoured within 5
          working days, at no fee, and without requiring extra personal
          information or a login.
        </li>
        <li>
          <strong>Sender details</strong> must stay correct for at least 30
          days after sending. If someone sends messages for you, the message
          must still identify your business.
        </li>
      </ul>
      <p>
        Whether a particular follow-up message counts as a marketing message
        depends on its content and context. If you plan automated SMS or email
        follow-up, check how your forms collect consent, and get advice if
        you&rsquo;re unsure.
      </p>
      <p className="note">
        This section is general information, not legal advice. Check the
        current ACMA guidance before you rely on it.
      </p>

      <h3>Privacy basics when collecting leads</h3>
      <p>
        The Privacy Act 1988 doesn&rsquo;t cover every small business. The
        OAIC says most small businesses with annual turnover of $3 million or
        less aren&rsquo;t covered, but some are regardless of turnover,
        including health service providers. If your business is covered, the
        Australian Privacy Principles apply.
      </p>
      <p>
        Under APP 5, a covered organisation that collects personal information
        must take reasonable steps to notify the person, or make them aware,
        of matters such as who is collecting it, why, who it is usually
        disclosed to, and how to access the privacy policy. The OAIC notes
        that for online forms, this can mean displaying the notice on the form
        or linking to it clearly.
      </p>
      <p>
        In practice, link to your privacy policy from your landing page forms
        and instant forms, and be clear about how you&rsquo;ll contact people.
      </p>

      <h2>Qualifying leads and handing off to booking</h2>
      <p>
        Not every lead is a fit. A few short qualifying questions, on the form
        or in the first conversation, help your team focus on leads you can
        actually help. Examples include the service they&rsquo;re interested
        in, their location or service area, and their timeframe.
      </p>
      <p>Once a lead is qualified, make booking the next step straight away:</p>
      <ul>
        <li>offer a booking link, or specific times</li>
        <li>confirm the booking by SMS or email</li>
        <li>send reminders before the appointment</li>
        <li>record the booking in your CRM</li>
      </ul>

      <h2>No-shows and leads who don&rsquo;t respond</h2>
      <p>Some leads won&rsquo;t answer the first time, and some booked appointments won&rsquo;t turn up. Plan for both:</p>
      <ul>
        <li>
          <strong>Unanswered leads:</strong> set a follow-up sequence across
          channels and days, and stop when the person asks you to or opts out.
        </li>
        <li>
          <strong>No-shows:</strong> follow up politely to offer a new time.
        </li>
        <li>
          <strong>Older leads:</strong> leads that didn&rsquo;t book can
          sometimes be contacted again later with a relevant offer, provided
          you have consent to do so.
        </li>
      </ul>
      <p>
        Record the outcome of each lead so you can see patterns, such as leads
        from a particular campaign or form that rarely answer.
      </p>

      <h2>Telling Meta which leads turned into bookings</h2>
      <p>
        By default, Meta optimises lead campaigns for the result you choose,
        often the lead itself. If you can tell Meta which leads turned out to
        be good leads or bookings, Meta can use that information.
      </p>
      <p>
        Meta describes a Conversions API for CRM integration that uploads
        later-stage events from your CRM back to Meta. Meta says that
        integrating your CRM and using the Conversion Leads performance goal
        may yield higher-quality leads that are more likely to convert. That
        performance goal is currently only compatible with Lead Ads using
        instant forms.
      </p>
      <p>Meta&rsquo;s guidelines for a good fit include:</p>
      <ul>
        <li>using Lead Ads with instant forms, ideally with the Meta Lead ID stored in your CRM</li>
        <li>generating at least 200 leads per month</li>
        <li>uploading data at least once a day</li>
        <li>the lead stage you want to optimise for happening within 28 days of the lead</li>
        <li>that stage having a conversion rate between 1% and 40%</li>
      </ul>
      <p>
        Meta estimates around 3 to 4 weeks to full optimisation, including a
        learning phase. Smaller businesses that don&rsquo;t meet these
        guidelines can still record outcomes in their CRM and use them to
        judge campaigns, even if they can&rsquo;t use this optimisation.
      </p>
      <p>
        Meta&rsquo;s Leads Centre can also be connected to the Conversions
        API. Meta says that once connected, you can choose Conversion leads as
        a performance goal for future campaigns.
      </p>

      <h2>Audit your current flow: questions to ask</h2>
      <ol>
        <li>Where do our Meta leads arrive: instant forms, landing pages, messages or calls?</li>
        <li>Does every lead reach our CRM automatically? Do Meta&rsquo;s lead numbers match our CRM?</li>
        <li>Who is responsible for responding to new leads?</li>
        <li>How long does it usually take to reply to a new lead, including after hours?</li>
        <li>How many follow-up attempts do we make, and over how many days?</li>
        <li>Do our forms collect consent for SMS and email follow-up, and do messages identify us and include an opt-out?</li>
        <li>Is our privacy policy linked from our forms?</li>
        <li>How does a lead book: a link, a call back, or messages back and forth?</li>
        <li>Do booked leads get reminders?</li>
        <li>What happens to no-shows and leads who don&rsquo;t respond?</li>
        <li>Do we record whether each lead was contacted, qualified, booked and attended?</li>
        <li>Can we see cost per booked appointment by campaign?</li>
        <li>Are outcomes sent back to Meta?</li>
      </ol>

      <h2>What to measure at each stage</h2>
      <p>
        Track these over the same time period, and compare them by campaign,
        form or landing page where you can.
      </p>
      <table>
        <thead>
          <tr>
            <th>Stage</th>
            <th>Metric</th>
            <th>How to calculate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ads</td>
            <td>Cost per lead</td>
            <td>Ad spend ÷ leads</td>
          </tr>
          <tr>
            <td>Capture</td>
            <td>Lead capture rate</td>
            <td>Leads in CRM ÷ leads reported by Meta</td>
          </tr>
          <tr>
            <td>First response</td>
            <td>Time to first response</td>
            <td>Time from enquiry to first reply</td>
          </tr>
          <tr>
            <td>Contact</td>
            <td>Contact rate</td>
            <td>Leads reached ÷ leads received</td>
          </tr>
          <tr>
            <td>Qualification</td>
            <td>Qualified lead rate</td>
            <td>Qualified leads ÷ leads reached</td>
          </tr>
          <tr>
            <td>Booking</td>
            <td>Lead-to-booking rate</td>
            <td>Booked appointments ÷ leads received</td>
          </tr>
          <tr>
            <td>Booking</td>
            <td>Cost per booked appointment</td>
            <td>Ad spend ÷ booked appointments</td>
          </tr>
          <tr>
            <td>Attendance</td>
            <td>Show rate</td>
            <td>Attended appointments ÷ booked appointments</td>
          </tr>
          <tr>
            <td>Outcome</td>
            <td>Appointment-to-customer rate</td>
            <td>New customers ÷ attended appointments</td>
          </tr>
        </tbody>
      </table>
      <p>
        We haven&rsquo;t included benchmark figures, because good results vary
        widely by industry, offer and market. Your own trend over time, and
        comparisons between campaigns, are more useful than a generic
        benchmark.
      </p>
      <p>
        If you want the ads, the landing page, follow-up and booking handled
        as one system, see{" "}
        <Link href="/facebook-instagram-ads-australia">
          Facebook &amp; Instagram ads management for Australian businesses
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
          <a href="https://en-gb.facebook.com/business/help/252352181957512" rel="noopener noreferrer" target="_blank">
            About instant form types
          </a>
          .
        </li>
        <li>
          Meta Business Help Centre,{" "}
          <a href="https://en-gb.facebook.com/business/help/1526849577619206" rel="noopener noreferrer" target="_blank">
            About expired leads
          </a>
          .
        </li>
        <li>
          Meta for Developers,{" "}
          <a href="https://developers.facebook.com/docs/marketing-api/guides/lead-ads/" rel="noopener noreferrer" target="_blank">
            Lead Ads
          </a>
          .
        </li>
        <li>
          Meta Business Help Centre,{" "}
          <a href="https://en-gb.facebook.com/business/help/929596264178167" rel="noopener noreferrer" target="_blank">
            Manage and download your leads in Leads Centre
          </a>
          .
        </li>
        <li>
          Meta for Developers,{" "}
          <a href="https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration" rel="noopener noreferrer" target="_blank">
            Conversions API for CRM integration
          </a>
          .
        </li>
        <li>
          ACMA,{" "}
          <a href="https://www.acma.gov.au/avoid-sending-spam" rel="noopener noreferrer" target="_blank">
            Avoid sending spam
          </a>
          .
        </li>
        <li>
          OAIC,{" "}
          <a href="https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" rel="noopener noreferrer" target="_blank">
            Small business
          </a>
          .
        </li>
        <li>
          OAIC,{" "}
          <a href="https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-5-app-5-notification-of-the-collection-of-personal-information" rel="noopener noreferrer" target="_blank">
            Chapter 5: APP 5 Notification of the collection of personal information
          </a>
          .
        </li>
      </ol>
    </GuideShell>
  );
}
