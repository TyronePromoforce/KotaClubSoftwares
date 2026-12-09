import Link from "next/link";
import { AdminHeading, buttonClass } from "@/components/admin/ui";
import { countNewContactRequests } from "@/server/contacts";
import { listAllEvents, upcomingOnly } from "@/server/events";
import { verifySession } from "@/server/session";
import { formatEventDate } from "@/server/time";

export default async function AdminOverview() {
  const admin = await verifySession();
  const [newRequests, allEvents] = await Promise.all([countNewContactRequests(), listAllEvents()]);
  const upcoming = upcomingOnly(allEvents.filter((e) => e.published), new Date()).slice(0, 5);
  const drafts = allEvents.filter((e) => !e.published).length;

  return (
    <>
      <AdminHeading title={`Hello, ${admin.name.split(" ")[0]}`} />
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-ink/10 bg-white/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Contact requests</p>
          <p className="mt-2 font-display text-5xl">{newRequests}</p>
          <p className="text-ink-soft">{newRequests === 1 ? "new request waiting" : "new requests waiting"}</p>
          <Link href="/admin/requests" className={`${buttonClass.primary} mt-5`}>
            Open requests
          </Link>
        </section>
        <section className="rounded-2xl border border-ink/10 bg-white/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Upcoming events</p>
          {upcoming.length === 0 ? (
            <p className="mt-3 text-ink-soft">No published upcoming events.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {upcoming.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/events/${e.id}`} className="font-semibold hover:text-ember">
                    {e.title}
                  </Link>
                  <span className="block text-sm text-ink-soft">{formatEventDate(e.startsAt, e.endsAt)}</span>
                </li>
              ))}
            </ul>
          )}
          {drafts > 0 && <p className="mt-3 text-sm text-ink-soft">{drafts} draft{drafts === 1 ? "" : "s"} not yet published.</p>}
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/admin/events/new" className={buttonClass.primary}>
              Add event
            </Link>
            <Link href="/admin/events" className={buttonClass.secondary}>
              All events
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
