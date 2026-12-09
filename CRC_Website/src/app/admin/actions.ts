"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { adminInput, createAdmin, findAdminByEmail, setAdminActive, verifyCredentials } from "@/server/admins";
import { clearContactRequest, deleteClearedContactRequest, restoreContactRequest } from "@/server/contacts";
import { createEvent, deleteEvent, eventInput, EVENTS_TAG, setEventPublished, updateEvent } from "@/server/events";
import { clientIp, isRateLimited } from "@/server/rate-limit";
import { createSession, deleteSession, verifySession } from "@/server/session";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  ok?: string;
  /** What was typed, sent back on error so the form isn't wiped. */
  values?: Record<string, string | boolean>;
};

function idFrom(formData: FormData): number {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("Missing or invalid id.");
  return id;
}

// ---- Login -----------------------------------------------------------------

const LOGIN_LIMIT = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isRateLimited(`login:${await clientIp()}`, LOGIN_LIMIT, LOGIN_WINDOW_MS)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }
  const email = String(formData.get("email") ?? "");
  const admin = await verifyCredentials(email, String(formData.get("password") ?? ""));
  if (!admin) return { error: "That email and password don't match an active admin account.", values: { email } };
  await createSession(admin.id);
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

// ---- Contact requests ------------------------------------------------------

export async function clearRequest(formData: FormData) {
  const admin = await verifySession();
  await clearContactRequest(idFrom(formData), admin.id);
  refresh();
}

export async function restoreRequest(formData: FormData) {
  await verifySession();
  await restoreContactRequest(idFrom(formData));
  refresh();
}

export async function deleteRequest(formData: FormData) {
  await verifySession();
  await deleteClearedContactRequest(idFrom(formData));
  refresh();
}

// ---- Events ----------------------------------------------------------------

function eventFields(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    startsAt: String(formData.get("startsAt") ?? ""),
    endsAt: String(formData.get("endsAt") ?? ""),
    location: String(formData.get("location") ?? ""),
    published: formData.get("published") === "on",
  };
}

export async function saveEvent(_prev: FormState, formData: FormData): Promise<FormState> {
  await verifySession();
  const fields = eventFields(formData);
  const parsed = eventInput.safeParse(fields);
  if (!parsed.success) {
    return { error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values: fields };
  }

  const rawId = formData.get("id");
  if (rawId) await updateEvent(idFrom(formData), fields);
  else await createEvent(fields);
  updateTag(EVENTS_TAG);
  redirect("/admin/events");
}

export async function removeEvent(formData: FormData) {
  await verifySession();
  await deleteEvent(idFrom(formData));
  updateTag(EVENTS_TAG);
  redirect("/admin/events");
}

export async function togglePublished(formData: FormData) {
  await verifySession();
  await setEventPublished(idFrom(formData), formData.get("published") === "true");
  updateTag(EVENTS_TAG);
}

// ---- Admin users -----------------------------------------------------------

export async function addAdmin(_prev: FormState, formData: FormData): Promise<FormState> {
  await verifySession();
  const parsed = adminInput.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  if (await findAdminByEmail(parsed.data.email)) return { error: "An admin with that email already exists." };
  await createAdmin(parsed.data);
  refresh();
  return { ok: `${parsed.data.name} can now log in.` };
}

export async function setAdminAccess(formData: FormData) {
  const me = await verifySession();
  const id = idFrom(formData);
  if (id === me.id) return; // You can't lock yourself out.
  await setAdminActive(id, formData.get("active") === "true");
  refresh();
}
