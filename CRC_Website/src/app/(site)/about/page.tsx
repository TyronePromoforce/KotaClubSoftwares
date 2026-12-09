import type { Metadata } from "next";
import { PageHero, Section, SectionTitle } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const beliefs = [
  ["The Bible", "We believe the Bible is the inspired Word of God and our guide for faith and life."],
  ["Jesus Christ", "We believe Jesus is the Son of God, who died for our sins and rose again."],
  ["Salvation", "We believe everyone can be saved by grace through faith in Jesus."],
  ["The Holy Spirit", "We believe in the baptism of the Holy Spirit and His gifts for today."],
  ["Healing", "We believe God still heals and does miracles in answer to prayer."],
  ["The Church", "We believe the church is a family called to worship, grow and reach others."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title={`Who we are at ${site.name}`}>
        <p>A family of believers in {site.town}, hungry for God&apos;s presence and passionate about seeing lives changed.</p>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <SectionTitle eyebrow="Our vision" title="To see revival in our hearts, our homes and our town." />
          <div className="space-y-4 text-ink-soft">
            <p>
              We are a Pentecostal church that believes God is still moving today. Our heart is to worship Him
              freely, teach His Word faithfully and love our community practically.
            </p>
            <p>
              Every person who walks through our doors matters to God and to us. We want to help you know Jesus,
              find your purpose and grow into everything He has called you to be.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-sand">
        <SectionTitle eyebrow="Our leadership" title="Meet our pastors" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {site.leaders.map((l) => (
            <div key={l.name} className="flex gap-5 rounded-2xl bg-cream p-6">
              <div className="grain flex h-20 w-20 shrink-0 items-center justify-center rounded-full font-display text-2xl text-gold">
                {l.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <h3 className="font-display text-xl">{l.name}</h3>
                <p className="text-sm font-semibold text-ember">{l.role}</p>
                <p className="mt-2 text-sm text-ink-soft">{l.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle eyebrow="What we believe" title="Our foundations" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-ink/10 p-6">
              <h3 className="font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
