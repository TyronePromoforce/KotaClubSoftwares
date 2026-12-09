import type { Metadata } from "next";
import Link from "next/link";
import { togglePublished } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/ConfirmButton";
import { AdminHeading, buttonClass, Empty } from "@/components/admin/ui";
import { listAllEvents } from "@/server/events";
import { verifySession } from "@/server/session";
import { formatEventDate } from "@/server/time";

export const metadata: Metadata = { title: "Events" };

export default async function AdminEventsPage() {
  await verifySession();
  const list = await listAllEvents();
  const now = new Date();

  return (
    <>
      <AdminHeading title="Events">
        <Link href="/admin/events/new" className={buttonClass.primary}>
          Add event
        </Link>
      </AdminHeading>

      {list.length === 0 ? (
        <Empty>No events yet. Add one to show it on the website.</Empty>
      ) : (
        <ul className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white/60">
          {list.map((e) => {
            const past = e.startsAt && (e.endsAt ?? e.startsAt) < now;
            return (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="min-w-0">
                  <Link href={`/admin/events/${e.id}`} className="font-semibold hover:text-ember">
                    {e.title}
                  </Link>
                  <p className="text-sm text-ink-soft">
                    {formatEventDate(e.startsAt, e.endsAt)}
                    {past && " · finished"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      e.published ? "bg-emerald-100 text-emerald-800" : "bg-sand text-ink-soft"
                    }`}
                  >
                    {e.published ? "Published" : "Draft"}
                  </span>
                  <form action={togglePublished}>
                    <input type="hidden" name="id" value={e.id} />
                    <input type="hidden" name="published" value={String(!e.published)} />
                    <SubmitButton className={buttonClass.secondary}>{e.published ? "Unpublish" : "Publish"}</SubmitButton>
                  </form>
                  <Link href={`/admin/events/${e.id}`} className={buttonClass.secondary}>
                    Edit
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
