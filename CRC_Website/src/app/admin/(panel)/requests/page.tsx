import type { Metadata } from "next";
import Link from "next/link";
import { clearRequest, deleteRequest, restoreRequest } from "@/app/admin/actions";
import { ConfirmButton, SubmitButton } from "@/components/admin/ConfirmButton";
import { AdminHeading, buttonClass, Empty } from "@/components/admin/ui";
import { ContactView, listContactRequests, RETENTION_DAYS, topicLabels } from "@/server/contacts";
import { verifySession } from "@/server/session";
import { formatStamp } from "@/server/time";

export const metadata: Metadata = { title: "Contact requests" };

export default async function RequestsPage({ searchParams }: PageProps<"/admin/requests">) {
  await verifySession();
  const view = (await searchParams).view === ContactView.Cleared ? ContactView.Cleared : ContactView.New;
  const requests = await listContactRequests(view);

  return (
    <>
      <AdminHeading title="Contact requests" />
      <div className="mb-6 flex gap-2" role="tablist">
        {[
          { v: ContactView.New, label: "New" },
          { v: ContactView.Cleared, label: "Cleared" },
        ].map((t) => (
          <Link
            key={t.v}
            role="tab"
            aria-selected={view === t.v}
            href={t.v === ContactView.New ? "/admin/requests" : `/admin/requests?view=${t.v}`}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${view === t.v ? "bg-ink text-cream" : "bg-sand text-ink-soft hover:text-ink"}`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {view === ContactView.Cleared && (
        <p className="mb-4 text-sm text-ink-soft">Cleared requests are deleted automatically {RETENTION_DAYS} days after they were cleared.</p>
      )}

      {requests.length === 0 ? (
        <Empty>{view === ContactView.New ? "No new requests. You're all caught up." : "Nothing has been cleared yet."}</Empty>
      ) : (
        <ul className="space-y-4">
          {requests.map((r) => (
            <li key={r.id} className="rounded-2xl border border-ink/10 bg-white/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-ink-soft">
                    <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-semibold text-ink">{topicLabels[r.topic]}</span>{" "}
                    {formatStamp(r.createdAt)}
                    {r.phone && (
                      <>
                        {" · "}
                        <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className="text-ember hover:text-ember-dark">
                          {r.phone}
                        </a>
                      </>
                    )}
                  </p>
                </div>
                <div className="flex gap-2">
                  {view === ContactView.New ? (
                    <form action={clearRequest}>
                      <input type="hidden" name="id" value={r.id} />
                      <SubmitButton className={buttonClass.secondary}>Clear</SubmitButton>
                    </form>
                  ) : (
                    <>
                      <form action={restoreRequest}>
                        <input type="hidden" name="id" value={r.id} />
                        <SubmitButton className={buttonClass.secondary}>Restore</SubmitButton>
                      </form>
                      <form action={deleteRequest}>
                        <input type="hidden" name="id" value={r.id} />
                        <ConfirmButton className={buttonClass.danger} message={`Delete the request from ${r.name} permanently? This can't be undone.`}>
                          Delete permanently
                        </ConfirmButton>
                      </form>
                    </>
                  )}
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-ink">{r.message}</p>
              {r.clearedAt && <p className="mt-3 text-xs text-ink-soft">Cleared {formatStamp(r.clearedAt)}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
