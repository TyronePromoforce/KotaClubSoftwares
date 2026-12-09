import type { Metadata } from "next";
import { setAdminAccess } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/ConfirmButton";
import { AddAdminForm } from "@/components/admin/AddAdminForm";
import { AdminHeading, buttonClass } from "@/components/admin/ui";
import { listAdmins } from "@/server/admins";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "Admins" };

export default async function AdminsPage() {
  const me = await verifySession();
  const admins = await listAdmins();

  return (
    <>
      <AdminHeading title="Admins" />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ul className="divide-y divide-ink/10 self-start rounded-2xl border border-ink/10 bg-white/60">
          {admins.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="font-semibold">
                  {a.name} {a.id === me.id && <span className="text-sm font-normal text-ink-soft">(you)</span>}
                </p>
                <p className="text-sm text-ink-soft">{a.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${a.active ? "bg-emerald-100 text-emerald-800" : "bg-sand text-ink-soft"}`}>
                  {a.active ? "Active" : "Turned off"}
                </span>
                {a.id !== me.id && (
                  <form action={setAdminAccess}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="active" value={String(!a.active)} />
                    <SubmitButton className={a.active ? buttonClass.danger : buttonClass.secondary}>{a.active ? "Turn off" : "Turn on"}</SubmitButton>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ul>
        <section className="rounded-2xl bg-sand p-6">
          <h2 className="font-display text-xl">Add an admin</h2>
          <p className="mt-1 text-sm text-ink-soft">Give them the password in person; they can log in straight away.</p>
          <AddAdminForm />
        </section>
      </div>
    </>
  );
}
