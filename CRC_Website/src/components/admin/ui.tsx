import type { ReactNode } from "react";

export const inputClass =
  "mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2.5 outline-none focus:border-ember focus:ring-2 focus:ring-ember/20";

export const buttonClass = {
  primary: "inline-flex items-center justify-center rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-cream hover:bg-ember-dark disabled:opacity-60",
  secondary: "inline-flex items-center justify-center rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink hover:bg-sand",
  danger: "inline-flex items-center justify-center rounded-full border border-ember-dark/40 px-4 py-2 text-sm font-semibold text-ember-dark hover:bg-ember/10",
} as const;

export function AdminHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <h1 className="font-display text-3xl">{title}</h1>
      {children}
    </div>
  );
}

export function Field({ label, error, children, hint }: { label: string; error?: string[]; children: ReactNode; hint?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {hint && <span className="ml-1 font-normal text-ink-soft">{hint}</span>}
      {children}
      {error?.[0] && <span className="mt-1 block font-normal text-ember-dark">{error[0]}</span>}
    </label>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-ink/20 p-8 text-center text-ink-soft">{children}</p>;
}
