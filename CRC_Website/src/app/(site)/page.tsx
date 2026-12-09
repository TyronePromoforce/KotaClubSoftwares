import Link from "next/link";
import { Flame } from "@/components/Flame";
import { ButtonLink, Icon, Section, SectionTitle } from "@/components/ui";
import { Suspense } from "react";
import { EventsSkeleton, UpcomingEventsList } from "@/components/UpcomingEvents";
import { ministries, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="grain relative overflow-hidden text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Welcome home · {site.town}</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">
              Revival starts <em className="text-gold">here.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-cream/80">
              {site.name} is a Spirit-filled church family in {site.town}. {site.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/visit">Plan your visit</ButtonLink>
              <ButtonLink href={site.facebookUrl} variant="ghost">Watch on Facebook</ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto hidden md:block">
            <div className="absolute inset-0 -z-0 rounded-full bg-gold/25 blur-3xl" />
            <Flame className="relative h-80 w-64" />
          </div>
        </div>
      </section>

      <section className="-mt-10 relative z-10">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 shadow-xl shadow-ink/10 md:grid-cols-3">
            {site.services.map((s) => (
              <div key={s.name} className="bg-cream p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">{s.day}</p>
                <p className="mt-2 font-display text-3xl">{s.time}</p>
                <p className="mt-1 font-semibold">{s.name}</p>
                <p className="mt-2 text-sm text-ink-soft">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <SectionTitle eyebrow="Who we are" title="A church on fire for Jesus and full of love for people.">
            We believe in the power of the Holy Spirit to change lives today. Whether you have walked with God for
            years or are just curious about faith, there is a place for you here.
          </SectionTitle>
          <ul className="space-y-4">
            {[
              ["Spirit-filled worship", "Heartfelt praise that makes room for God to move."],
              ["Bible-based teaching", "Practical preaching from the Word for everyday life."],
              ["A real family", "People who pray for you, walk with you and celebrate with you."],
            ].map(([title, text]) => (
              <li key={title} className="rounded-xl border border-ink/10 bg-white/60 p-5">
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10">
          <Link href="/about" className="font-semibold text-ember hover:text-ember-dark">
            Read our story →
          </Link>
        </div>
      </Section>

      <Section className="bg-sand">
        <SectionTitle eyebrow="Get connected" title="There is a place for everyone." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.slice(0, 3).map((m) => (
            <div key={m.title} className="rounded-2xl bg-cream p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ember/10 text-ember">
                <Icon name={m.icon} />
              </span>
              <h3 className="mt-4 font-display text-xl">{m.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{m.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/ministries" className="font-semibold text-ember hover:text-ember-dark">
            See all ministries →
          </Link>
        </div>
      </Section>

      <Section>
        <SectionTitle eyebrow="What's coming up" title="Upcoming events" />
        <div className="mt-10">
          <Suspense fallback={<EventsSkeleton />}>
            <UpcomingEventsList />
          </Suspense>
        </div>
        <div className="mt-8">
          <Link href="/events" className="font-semibold text-ember hover:text-ember-dark">
            See all events →
          </Link>
        </div>
      </Section>

      <section className="grain text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">We&apos;d love to meet you.</h2>
            <p className="mt-2 text-cream/80">Come as you are. Someone will be at the door to welcome you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/visit">Plan a visit</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Ask for prayer</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
