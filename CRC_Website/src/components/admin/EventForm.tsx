"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveEvent, type FormState } from "@/app/admin/actions";
import { buttonClass, Field, inputClass } from "./ui";

export type EventFormValues = {
  id?: number;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  location: string;
  published: boolean;
};

export function EventForm({ values }: { values: EventFormValues }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveEvent, {});
  const errors = state.fieldErrors;
  const v = { ...values, ...(state.values as Partial<EventFormValues> | undefined) };

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-ink/10 bg-white/60 p-6">
      {values.id && <input type="hidden" name="id" value={values.id} />}
      <Field label="Title" error={errors?.title}>
        <input name="title" required defaultValue={v.title} className={inputClass} />
      </Field>
      <Field label="Description" error={errors?.description}>
        <textarea name="description" rows={4} defaultValue={v.description} className={inputClass} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Starts" hint="(leave empty for “To be announced”)" error={errors?.startsAt}>
          <input name="startsAt" type="datetime-local" defaultValue={v.startsAt} className={inputClass} />
        </Field>
        <Field label="Ends" hint="(optional)" error={errors?.endsAt}>
          <input name="endsAt" type="datetime-local" defaultValue={v.endsAt} className={inputClass} />
        </Field>
      </div>
      <Field label="Location" hint="(optional, defaults to the church)" error={errors?.location}>
        <input name="location" defaultValue={v.location} className={inputClass} />
      </Field>
      <label className="flex items-center gap-3 text-sm font-medium">
        <input name="published" type="checkbox" defaultChecked={v.published} className="h-5 w-5 accent-ember" />
        Published: show this event on the website
      </label>
      <p className="text-xs text-ink-soft">Times are South African time (SAST).</p>
      {state.error && (
        <p className="text-sm text-ember-dark" role="alert">
          {state.error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={pending} className={buttonClass.primary}>
          {pending ? "Saving…" : values.id ? "Save changes" : "Add event"}
        </button>
        <Link href="/admin/events" className={buttonClass.secondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
