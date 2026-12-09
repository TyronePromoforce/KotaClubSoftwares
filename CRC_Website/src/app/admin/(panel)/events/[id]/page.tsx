import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { removeEvent } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { EventForm } from "@/components/admin/EventForm";
import { AdminHeading, buttonClass } from "@/components/admin/ui";
import { getEvent } from "@/server/events";
import { verifySession } from "@/server/session";
import { toLocalInputValue } from "@/server/time";

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: PageProps<"/admin/events/[id]">) {
  await verifySession();
  const id = Number((await params).id);
  const event = Number.isInteger(id) ? await getEvent(id) : undefined;
  if (!event) notFound();

  return (
    <>
      <AdminHeading title="Edit event">
        <form action={removeEvent}>
          <input type="hidden" name="id" value={event.id} />
          <ConfirmButton className={buttonClass.danger} message={`Delete “${event.title}”? This can't be undone.`}>
            Delete event
          </ConfirmButton>
        </form>
      </AdminHeading>
      <EventForm
        values={{
          id: event.id,
          title: event.title,
          description: event.description,
          startsAt: toLocalInputValue(event.startsAt),
          endsAt: toLocalInputValue(event.endsAt),
          location: event.location ?? "",
          published: event.published,
        }}
      />
    </>
  );
}
