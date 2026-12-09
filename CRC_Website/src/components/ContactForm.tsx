"use client";

import { useActionState } from "react";
import { submitContact, type ContactFormState } from "@/app/(site)/contact/actions";
import { ContactTopic } from "@/lib/contact-topics";
import { site } from "@/lib/site";

const initial: ContactFormState = { status: "idle" };

const field =
  "mt-1 w-full rounded-lg border border-ink/15 bg-white px-4 py-3 outline-none focus:border-ember focus:ring-2 focus:ring-ember/20";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const errors = state.status === "error" ? state.fieldErrors : undefined;

  if (state.status === "sent") {
    return (
      <div className="rounded-2xl bg-sand p-8" role="status">
        <h2 className="font-display text-2xl">Thank you, we&apos;ve received your message.</h2>
        <p className="mt-2 text-ink-soft">Someone from our team will get back to you soon. If you asked for prayer, we are praying with you.</p>
      </div>
    );
  }

  return (
    <form action={action} className="rounded-2xl bg-sand p-6 md:p-8">
      {/* Spam trap: hidden from people, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input name="name" required className={field} autoComplete="name" aria-invalid={!!errors?.name} />
          <FieldError messages={errors?.name} />
        </label>
        <label className="block text-sm font-medium">
          Phone <span className="text-ink-soft">(optional)</span>
          <input name="phone" type="tel" className={field} autoComplete="tel" />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        I&apos;d like to
        <select name="topic" className={field} defaultValue={ContactTopic.Question}>
          <option value={ContactTopic.Question}>Ask a question</option>
          <option value={ContactTopic.Prayer}>Share a prayer request</option>
          <option value={ContactTopic.Visit}>Plan a visit</option>
          <option value={ContactTopic.Serving}>Get involved</option>
        </select>
      </label>
      <label className="mt-5 block text-sm font-medium">
        Message
        <textarea name="message" required rows={5} className={field} aria-invalid={!!errors?.message} />
        <FieldError messages={errors?.message} />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="mt-6 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-cream hover:bg-ember-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      {state.status === "error" && (
        <p className="mt-4 text-sm text-ember-dark" role="alert">
          {state.message} You can also{" "}
          <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            message us on Facebook
          </a>
          .
        </p>
      )}
    </form>
  );
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <span className="mt-1 block text-sm font-normal text-ember-dark">{messages[0]}</span>;
}
