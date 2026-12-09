import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | CRC Admin" },
  robots: { index: false, follow: false },
};

// Every admin page reads the session cookie, so it renders per request inside this boundary.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-cream">
      <Suspense fallback={<p className="p-8 text-ink-soft">Loading…</p>}>{children}</Suspense>
    </div>
  );
}
