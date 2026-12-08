import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactDetails } from "@/components/ContactDetails";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_PROFILE, SHOWCASE } from "@/lib/catalogs";
import { CLIENTS, COMPANY, SERVICES, WHY } from "@/lib/site";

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
  { when: "1992–2001", what: "Mini Katiyo works as a graphic design consultant at Art Corporation, Zimbabwe." },
  { when: "2004", what: "Rocoflex is founded in Harare, Zimbabwe." },
  { when: "2026", what: "Rocoflex moves its market to the United States, with a new base in Fort Worth, Texas." },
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
                A design studio founded in Harare, Zimbabwe, specialising in graphic design, corporate
                wear, corporate gifts and packaging.
              </p>
              <p>
                {COMPANY.formerName} was established in {COMPANY.founded} and brings more than two
                decades of experience to helping organisations present their brands clearly and
                consistently.
              </p>
              <p>
                As of 2026, Rocoflex has moved its market to the United States, with a new base in Fort
                Worth, Texas. We continue to serve clients internationally.
              </p>
            </div>
          </Section>

          <Section index={1}>
            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {SERVICES.map((s, i) => (
                <li key={s.title} className="bg-white p-6 md:p-8">
                  <span className="font-serif text-olive-ink">0{i + 1}</span>
                  <h3 className="mt-2 text-2xl leading-snug">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section index={2}>
            <p className="text-lg leading-relaxed text-ink-soft">
              {COMPANY.contactPerson} is the owner of Rocoflex and a qualified graphic designer. She
              carries multiple endorsements across design, packaging, marketing and customer service.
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
            <p className="text-ink-soft">Our experience includes work with:</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {CLIENTS.map((c) => (
                <li key={c} className="py-4 font-serif text-2xl md:text-3xl">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-soft">We have also worked with a range of other companies.</p>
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
