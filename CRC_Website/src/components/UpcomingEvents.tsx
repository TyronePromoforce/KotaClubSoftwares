import { connection } from "next/server";
import type { ChurchEvent } from "@/db/schema";
import { site } from "@/lib/site";
import { getPublishedEvents, upcomingOnly } from "@/server/events";
import { formatEventDate } from "@/server/time";

async function loadUpcoming(limit?: number): Promise<ChurchEvent[]> {
  // Wait for a real request: "upcoming" depends on today's date, and the database
  // isn't available while the site is being built.
  await connection();
  const list = upcomingOnly(await getPublishedEvents(), new Date());
  return limit ? list.slice(0, limit) : list;
}

function NoEvents() {
  return (
    <p className="rounded-2xl border border-dashed border-ink/20 p-8 text-center text-ink-soft">
      Nothing is planned just yet.{" "}
      <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ember hover:text-ember-dark">
        Follow us on Facebook
      </a>{" "}
      for the latest news.
    </p>
  );
}

/** Compact list for the home page. */
export async function UpcomingEventsList({ limit = 3 }: { limit?: number }) {
  const list = await loadUpcoming(limit);
  if (list.length === 0) return <NoEvents />;
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {list.map((e) => (
        <div key={e.id} className="grid gap-2 py-6 md:grid-cols-[260px_1fr]">
          <p className="text-sm font-semibold text-ember">{formatEventDate(e.startsAt, e.endsAt)}</p>
          <div>
            <h3 className="font-display text-xl">{e.title}</h3>
            {e.description && <p className="mt-1 text-sm text-ink-soft">{e.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Card grid for the Events page. */
export async function UpcomingEventsGrid() {
  const list = await loadUpcoming();
  if (list.length === 0) return <NoEvents />;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {list.map((e) => (
        <article key={e.id} className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white/60">
          <div className="grain flex min-h-24 items-center px-6 py-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{formatEventDate(e.startsAt, e.endsAt)}</p>
          </div>
          <div className="flex-1 p-6">
            <h2 className="font-display text-2xl">{e.title}</h2>
            {e.description && <p className="mt-2 text-sm text-ink-soft">{e.description}</p>}
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft">{e.location ?? `${site.name}, ${site.town}`}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EventsSkeleton() {
  return <div className="h-40 animate-pulse rounded-2xl bg-sand" aria-label="Loading events" />;
}
