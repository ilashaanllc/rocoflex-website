import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactDetails } from "@/components/ContactDetails";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_PROFILE, SHOWCASE } from "@/lib/catalogs";
import { CLIENT_GROUPS, COMPANY, SOURCING, WHY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "The Rocoflex company profile: about us, services, founder, selected clients, why Rocoflex and contact details. Download the PDF.",
  alternates: { canonical: "/company-profile" },
};

const SECTIONS = [
  { id: "about", title: "About Us" },
  { id: "services", title: "Our Services" },
  { id: "founder", title: "Our Founder" },
  { id: "clients", title: "Selected Clients" },
  { id: "why", title: "Why Rocoflex" },
  { id: "contact", title: "Contact Us" },
] as const;

const TIMELINE = [
  { when: "1992–2001", what: "Graphic design consultant at Art Corporation in Zimbabwe." },
  { when: "2004", what: "Founded Rocoflex Design Studio in Harare, Zimbabwe." },
  { when: "2026", what: "Relocated headquarters to Fort Worth, Texas, USA." },
] as const;

/** Service descriptions as worded in the company profile PDF. */
const PROFILE_SERVICES = [
  { title: "Graphic design", text: "Strategic visual identities, logos and brand guidelines that make your business instantly recognisable." },
  { title: "Packaging design", text: "Custom retail and consumer product packaging crafted to stand out on the shelf with purpose and appeal." },
  { title: "Corporate wear", text: "High-quality branded apparel that helps your team represent your organisation with pride." },
  { title: "Corporate gifts & promotional merchandise", text: "Curated, custom-branded merchandise for client gifting, staff milestones, events and awareness campaigns." },
] as const;

function Section({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = SECTIONS[index];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal scroll-mt-28 border-t border-line py-12 md:py-16">
      <p className="font-serif text-lg text-olive-ink">0{index + 1}</p>
      <h2 id={`${id}-title`} className="mt-2 text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function CompanyProfilePage() {
  return (
    <>
      <PageHeader eyebrow="Company profile" title="Rocoflex Company Profile" image={SHOWCASE.profile}>
        <p>
          Who we are, what we do and who we have worked with: the full company profile, on one page.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={COMPANY_PROFILE.href} download={COMPANY_PROFILE.fileName} className="btn-primary">
            <DownloadIcon /> Download PDF
          </a>
          <a href={COMPANY_PROFILE.href} target="_blank" rel="noopener" className="btn-outline">
            Open in browser
          </a>
        </div>
      </PageHeader>

      <div className="container-page grid gap-10 py-6 md:py-10 lg:grid-cols-[220px_1fr] lg:gap-20">
        {/* Contents: sticky on desktop, a compact row of links on mobile */}
        <nav aria-label="Contents" className="lg:sticky lg:top-32 lg:self-start lg:pt-16">
          <p className="eyebrow">Contents</p>
          <ol className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm lg:flex-col lg:gap-3">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-baseline gap-3 text-ink-soft transition-colors hover:text-olive-ink">
                  <span className="font-serif text-olive-ink">0{i + 1}</span>
                  <span className="border-b border-transparent group-hover:border-lime">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-3xl">
          <Section index={0}>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              <p className="font-serif text-2xl leading-snug text-ink md:text-3xl">
                One studio, from initial concept to finished product.
              </p>
              <p>
                Founded in Harare, Zimbabwe in {COMPANY.founded}, {COMPANY.fullName} brings more than two
                decades of experience helping organisations present their brands clearly and
                consistently. We specialise in graphic design, custom retail packaging, corporate apparel
                and promotional merchandise, handling the creative and production process under one roof
                so your brand looks cohesive everywhere it appears.
              </p>
              <p>
                As of 2026, {COMPANY.legalName} has relocated its headquarters to Fort Worth, Texas,
                expanding into the US market while continuing to serve clients worldwide.
              </p>
            </div>
          </Section>

          <Section index={1}>
            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {PROFILE_SERVICES.map((s, i) => (
                <li key={s.title} className="bg-white p-6 md:p-8">
                  <span className="font-serif text-olive-ink">0{i + 1}</span>
                  <h3 className="mt-2 text-2xl leading-snug">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section index={2}>
            <p className="font-serif text-2xl text-ink">
              {COMPANY.contactPerson}, Founder &amp; Creative Director
            </p>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">
              {COMPANY.contactPerson} is a qualified graphic designer with more than 30 years of industry
              experience. She brings proven expertise across brand strategy, retail packaging, marketing
              and hands-on client service, ensuring every project meets exacting creative and production
              standards.
            </p>
            <ol className="mt-10 border-l border-line">
              {TIMELINE.map((t) => (
                <li key={t.when} className="relative pb-8 pl-8 last:pb-0">
                  <span aria-hidden="true" className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-lime" />
                  <p className="font-serif text-2xl text-olive-ink">{t.when}</p>
                  <p className="mt-1 leading-relaxed text-ink-soft">{t.what}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section index={3}>
            <p className="text-lg leading-relaxed text-ink-soft">
              Over the past two decades we have partnered with United Nations agencies, leading beverage
              producers, hospitality landmarks, logistics leaders and premier educational institutions.
            </p>
            <div className="mt-10 space-y-12">
              {CLIENT_GROUPS.map((g) => (
                <div key={g.title}>
                  <h3 className="font-sans text-xs font-medium tracking-[0.2em] text-olive-ink uppercase">{g.title}</h3>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {g.clients.map((c) => (
                      <li key={c.name} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-baseline sm:gap-6">
                        <span className="font-serif text-2xl leading-snug">{c.name}</span>
                        <span className="text-sm leading-relaxed text-ink-soft">{c.work}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 border-l-2 border-lime bg-cream-soft p-6 md:p-8">
              <h3 className="text-2xl">{SOURCING.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{SOURCING.text}</p>
            </div>
          </Section>

          <Section index={4}>
            <ul className="grid gap-8 sm:grid-cols-3">
              {WHY.map((w) => (
                <li key={w.title} className="border-t-2 border-lime pt-5">
                  <h3 className="text-2xl">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section index={5}>
            <div className="grid gap-8 bg-cream-soft p-8 sm:grid-cols-[1fr_auto] sm:items-end md:p-10">
              <ContactDetails showPerson className="text-ink" />
              <a href={COMPANY_PROFILE.href} download={COMPANY_PROFILE.fileName} className="btn-primary">
                <DownloadIcon /> Download PDF
              </a>
            </div>
          </Section>
        </article>
      </div>
    </>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
