import type { Metadata } from "next";
import { ButtonLink, Icon, PageHero, Section } from "@/components/ui";
import { ministries } from "@/lib/site";

export const metadata: Metadata = { title: "Ministries" };

export default function MinistriesPage() {
  return (
    <>
      <PageHero eyebrow="Ministries" title="Grow, serve and belong.">
        <p>Church is more than a Sunday. Find a group where you can make friends and use your gifts.</p>
      </PageHero>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m) => (
            <div key={m.title} className="rounded-2xl border border-ink/10 bg-white/60 p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ember/10 text-ember">
                <Icon name={m.icon} />
              </span>
              <h2 className="mt-4 font-display text-2xl">{m.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{m.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-sand p-8 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl">Want to get involved?</h2>
            <p className="mt-1 text-ink-soft">Tell us where you&apos;d like to serve and we&apos;ll connect you.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
