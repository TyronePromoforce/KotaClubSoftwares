import { Address } from "@/components/Address";
import type { Metadata } from "next";
import { ButtonLink, PageHero, Section, SectionTitle } from "@/components/ui";
import { mapQuery, site } from "@/lib/site";

export const metadata: Metadata = { title: "Plan a Visit" };

const expect = [
  ["A warm welcome", "Our team will greet you at the door and help you find a seat."],
  ["Lively worship", "We sing, pray and praise God together. Join in as you feel comfortable."],
  ["A message from the Bible", "Clear, practical teaching that you can take into your week."],
  ["Something for the kids", "Children's church runs during the Sunday service."],
];

export default function VisitPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
  return (
    <>
      <PageHero eyebrow="Plan a visit" title="Your first Sunday, made easy.">
        <p>Come as you are. Here is everything you need to know before you arrive.</p>
      </PageHero>

      <Section>
        <SectionTitle eyebrow="Service times" title="Join us this week" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {site.services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-ink/10 bg-white/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">{s.day}</p>
              <p className="mt-2 font-display text-4xl">{s.time}</p>
              <p className="mt-2 font-semibold">{s.name}</p>
              <p className="mt-2 text-sm text-ink-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-sand">
        <SectionTitle eyebrow="What to expect" title="A Sunday at CRC" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2">
          {expect.map(([title, text], i) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-cream p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember font-semibold text-cream">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl">{title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionTitle eyebrow="Location" title="How to find us" />
            <Address className="mt-6 text-ink-soft" />
            <div className="mt-6">
              <ButtonLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}>
                Get directions
              </ButtonLink>
            </div>
          </div>
          <iframe
            title={`Map to ${site.name}`}
            src={mapSrc}
            className="h-80 w-full rounded-2xl border border-ink/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>
    </>
  );
}
