import "server-only";
import { errors, jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getActiveAdmin } from "./admins";
import { SESSION_COOKIE } from "./session-cookie";

const SESSION_HOURS = 8;
const DEV_SECRET = "dev-only-secret-change-me-dev-only-secret";

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET must be set to at least 32 characters.");
    return new TextEncoder().encode(DEV_SECRET);
  }
  return new TextEncoder().encode(secret);
}

/** Secure cookies need HTTPS; COOKIE_SECURE=false allows testing over plain http. */
function secureCookie() {
  if (process.env.COOKIE_SECURE) return process.env.COOKIE_SECURE === "true";
  return process.env.NODE_ENV === "production";
}

export async function createSession(adminId: number) {
  const expires = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);
  const token = await new SignJWT({ sub: String(adminId) })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expires)
    .sign(key());
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: secureCookie(), sameSite: "lax", path: "/", expires });
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

async function readAdminId(): Promise<number | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return payload.sub ? Number(payload.sub) : null;
  } catch (err) {
    // An expired or tampered cookie just means "not logged in"; anything else is a real fault.
    if (err instanceof errors.JOSEError) return null;
    throw err;
  }
}

/** The real access check: call at the top of every admin page and action. */
export const verifySession = cache(async () => {
  const id = await readAdminId();
  const admin = id ? await getActiveAdmin(id) : null;
  if (!admin) redirect("/admin/login");
  return admin;
});
