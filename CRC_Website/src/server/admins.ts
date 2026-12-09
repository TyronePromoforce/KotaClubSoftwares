import "server-only";
import { hash, verify } from "@node-rs/argon2";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/client";
import { adminUsers, type AdminUser } from "@/db/schema";

export const adminInput = z.object({
  name: z.string().trim().min(1, "Enter a name.").max(100),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  password: z.string().min(10, "Use at least 10 characters."),
});

export type PublicAdmin = Omit<AdminUser, "passwordHash">;

const publicColumns = {
  id: adminUsers.id,
  name: adminUsers.name,
  email: adminUsers.email,
  active: adminUsers.active,
  createdAt: adminUsers.createdAt,
};

export async function createAdmin(input: z.input<typeof adminInput>): Promise<PublicAdmin> {
  const data = adminInput.parse(input);
  const [row] = await db
    .insert(adminUsers)
    .values({ name: data.name, email: data.email, passwordHash: await hash(data.password) })
    .returning(publicColumns);
  return row;
}

export async function findAdminByEmail(email: string) {
  return db.query.adminUsers.findFirst({ where: eq(adminUsers.email, email.trim().toLowerCase()) });
}

/** Returns the admin when the email and password match an active account. */
export async function verifyCredentials(email: string, password: string): Promise<PublicAdmin | null> {
  const user = await findAdminByEmail(email);
  if (!user || !user.active) return null;
  if (!(await verify(user.passwordHash, password))) return null;
  return { id: user.id, name: user.name, email: user.email, active: user.active, createdAt: user.createdAt };
}

export async function getActiveAdmin(id: number): Promise<PublicAdmin | null> {
  const [row] = await db.select(publicColumns).from(adminUsers).where(eq(adminUsers.id, id));
  return row && row.active ? row : null;
}

export async function listAdmins(): Promise<PublicAdmin[]> {
  return db.select(publicColumns).from(adminUsers).orderBy(asc(adminUsers.name));
}

export async function setAdminActive(id: number, active: boolean) {
  await db.update(adminUsers).set({ active }).where(eq(adminUsers.id, id));
}
