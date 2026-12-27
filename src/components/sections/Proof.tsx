import { Section, SectionEyebrow, SectionHeading, SectionLede } from "@/components/ui/Section";

const reportLines = [
  {
    label: "Booked appointments",
    detail: "How many enquiries turned into a booked time, not just a lead.",
  },
  {
    label: "Missed-call recovery",
    detail: "Whether calls that would have gone to voicemail were answered or followed up.",
  },
  {
    label: "Cost per booked appointment",
    detail: "Ad spend set against booked appointments, so cheap leads are not mistaken for results.",
  },
];

export function Proof() {
  return (
    <Section id="proof" className="relative">
      <div className="mb-16 max-w-[680px]">
        <SectionEyebrow>Reporting</SectionEyebrow>
        <SectionHeading>
          The numbers that matter
          <br />
          <span className="text-gradient">after the click.</span>
        </SectionHeading>
        <SectionLede>
          We report on booked appointments and the path that produced them.
          We do not publish unnamed client results or figures we cannot
          source. If you want to see how reporting would work for your
          business, that is part of the strategy call.
        </SectionLede>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {reportLines.map((item, i) => (
          <article
            key={item.label}
            className="gradient-border rounded-lg animate-fade-in-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex h-full flex-col rounded-lg bg-card p-7 shadow-card md:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {item.label}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-10 text-center text-[13px] leading-relaxed text-muted-foreground">
        Named client results are published only with permission and enough
        context to explain what was measured.
      </p>
    </Section>
  );
}
