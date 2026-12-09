import "server-only";
import { and, count, desc, eq, isNotNull, isNull, lt } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/client";
import { contactRequests } from "@/db/schema";
import { ContactTopic } from "@/lib/contact-topics";

export const RETENTION_DAYS = 90;

export const ContactView = { New: "new", Cleared: "cleared" } as const;
export type ContactView = (typeof ContactView)[keyof typeof ContactView];

const topics = Object.values(ContactTopic) as [ContactTopic, ...ContactTopic[]];

export const contactInput = z.object({
  name: z.string().trim().min(1, "Please tell us your name.").max(100),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .transform((v) => v || null),
  topic: z.enum(topics),
  message: z.string().trim().min(1, "Please write a message.").max(4000),
});

export const topicLabels: Record<ContactTopic, string> = {
  [ContactTopic.Question]: "Question",
  [ContactTopic.Prayer]: "Prayer request",
  [ContactTopic.Visit]: "Planning a visit",
  [ContactTopic.Serving]: "Getting involved",
};

export type ContactData = z.output<typeof contactInput>;

/** Callers validate with `contactInput` first so they can show field errors. */
export async function createContactRequest(data: ContactData) {
  const [row] = await db.insert(contactRequests).values(data).returning();
  return row;
}

export async function listContactRequests(view: ContactView) {
  return db
    .select()
    .from(contactRequests)
    .where(view === ContactView.New ? isNull(contactRequests.clearedAt) : isNotNull(contactRequests.clearedAt))
    .orderBy(desc(contactRequests.createdAt), desc(contactRequests.id));
}

export async function countNewContactRequests(): Promise<number> {
  const [{ total }] = await db.select({ total: count() }).from(contactRequests).where(isNull(contactRequests.clearedAt));
  return total;
}

export async function clearContactRequest(id: number, adminId: number) {
  await db.update(contactRequests).set({ clearedAt: new Date(), clearedBy: adminId }).where(eq(contactRequests.id, id));
}

export async function restoreContactRequest(id: number) {
  await db.update(contactRequests).set({ clearedAt: null, clearedBy: null }).where(eq(contactRequests.id, id));
}

/** Only cleared requests can be deleted, so a new one can't be lost by accident. */
export async function deleteClearedContactRequest(id: number) {
  await db.delete(contactRequests).where(and(eq(contactRequests.id, id), isNotNull(contactRequests.clearedAt)));
}

/** POPIA: keep cleared personal details no longer than needed. */
export async function purgeOldClearedRequests(): Promise<number> {
  const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
  const removed = await db
    .delete(contactRequests)
    .where(lt(contactRequests.clearedAt, cutoff))
    .returning({ id: contactRequests.id });
  return removed.length;
}
