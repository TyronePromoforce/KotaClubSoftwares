import type { Metadata } from "next";
import Link from "next/link";
import { Flame } from "@/components/Flame";
import { LoginForm } from "@/components/admin/LoginForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="grain flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-2xl bg-cream p-8 shadow-2xl shadow-black/30">
        <div className="flex items-center gap-2">
          <Flame className="h-9 w-7" />
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold">{site.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Admin</p>
          </div>
        </div>
        <h1 className="mt-6 font-display text-2xl">Log in</h1>
        <LoginForm />
        <Link href="/" className="mt-6 block text-center text-sm text-ink-soft hover:text-ink">
          ← Back to the website
        </Link>
      </div>
    </div>
  );
}
