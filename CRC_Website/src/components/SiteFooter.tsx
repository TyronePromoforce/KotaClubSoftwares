import { Address } from "./Address";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Flame } from "./Flame";

export function SiteFooter() {
  return (
    <footer className="bg-night text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="h-9 w-7" />
            <span className="font-display text-xl text-cream">{site.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Service times</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.services.map((s) => (
              <li key={s.name}>
                <span className="text-cream">{s.day}</span> · {s.time} · {s.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Find us</h2>
          <Address className="mt-4 text-sm" />
          <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-cream underline-offset-4 hover:underline">
            <FacebookIcon /> Follow us on Facebook
          </a>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© <CopyrightYear /> {site.name} {site.town}</p>
          <nav className="flex flex-wrap gap-4" aria-label="Footer">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-cream">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

// Cached so the year is fixed at build time and refreshed when the cache expires.
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V14h2.8v8h3.1z" />
    </svg>
  );
}
