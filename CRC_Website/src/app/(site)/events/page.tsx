import type { Metadata } from "next";
import { ButtonLink, PageHero, Section } from "@/components/ui";
import { Suspense } from "react";
import { EventsSkeleton, UpcomingEventsGrid } from "@/components/UpcomingEvents";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="What's happening at CRC">
        <p>Special services, conferences and community days. Follow our Facebook page for the latest news.</p>
      </PageHero>

      <Section>
        <Suspense fallback={<EventsSkeleton />}>
          <UpcomingEventsGrid />
        </Suspense>
        <div className="mt-12 text-center">
          <ButtonLink href={site.facebookUrl}>See latest updates on Facebook</ButtonLink>
        </div>
      </Section>
    </>
  );
}
