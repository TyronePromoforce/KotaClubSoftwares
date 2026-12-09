import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { Flame } from "@/components/Flame";
import { verifySession } from "@/server/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await verifySession();
  return (
    <>
      <header className="bg-night text-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/admin" className="flex items-center gap-2">
            <Flame className="h-8 w-6" />
            <span className="font-display text-lg">CRC Admin</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-cream/70 sm:inline">{admin.name}</span>
            <Link href="/" className="text-cream/70 hover:text-cream">
              View site
            </Link>
            <form action={logout}>
              <button type="submit" className="rounded-full border border-cream/30 px-3 py-1.5 hover:bg-cream/10">
                Log out
              </button>
            </form>
          </div>
        </div>
        <AdminNav />
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">{children}</main>
    </>
  );
}
