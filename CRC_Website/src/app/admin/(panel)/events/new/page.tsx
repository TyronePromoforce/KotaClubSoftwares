import type { Metadata } from "next";
import { EventForm } from "@/components/admin/EventForm";
import { AdminHeading } from "@/components/admin/ui";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "Add event" };

export default async function NewEventPage() {
  await verifySession();
  return (
    <>
      <AdminHeading title="Add event" />
      <EventForm values={{ title: "", description: "", startsAt: "", endsAt: "", location: "", published: true }} />
    </>
  );
}
