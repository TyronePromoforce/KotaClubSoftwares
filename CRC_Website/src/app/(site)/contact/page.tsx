import { Address } from "@/components/Address";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FacebookIcon } from "@/components/SiteFooter";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love to hear from you.">
        <p>Have a question, need prayer or want to know more? Send us a message.</p>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Visit</h2>
              <Address className="mt-2 text-ink-soft" />
            </div>
            {site.phone && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Call</h2>
                <a href={`tel:${site.phone}`} className="mt-2 block text-ink-soft hover:text-ink">{site.phone}</a>
              </div>
            )}
            {site.email && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Email</h2>
                <a href={`mailto:${site.email}`} className="mt-2 block text-ink-soft hover:text-ink">{site.email}</a>
              </div>
            )}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Message us</h2>
              <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-ink-soft hover:text-ink">
                <FacebookIcon /> {site.name} {site.town}
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
