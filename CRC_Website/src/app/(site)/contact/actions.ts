"use server";

import { ContactTopic } from "@/lib/contact-topics";
import { contactInput, createContactRequest } from "@/server/contacts";
import { clientIp, isRateLimited } from "@/server/rate-limit";

export type ContactFormState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[] | undefined> };

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

export async function submitContact(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  // Hidden "website" field: people never see it, bots fill it in. Pretend it worked.
  if (formData.get("website")) return { status: "sent" };

  if (isRateLimited(`contact:${await clientIp()}`, LIMIT, WINDOW_MS)) {
    return { status: "error", message: "You've sent a few messages already. Please try again in a little while." };
  }

  const parsed = contactInput.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone") ?? undefined,
    topic: formData.get("topic") ?? ContactTopic.Question,
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please check the form.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  await createContactRequest(parsed.data);
  return { status: "sent" };
}
