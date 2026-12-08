import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { COMPANY_PROFILE } from "@/lib/catalogs";
import { CLIENTS, SERVICES, WHY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "The Rocoflex company profile: about us, services, founder, selected clients, why Rocoflex and contact details. Download the PDF.",
  alternates: { canonical: "/company-profile" },
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
      <h2 id={id} className="text-2xl text-olive-ink md:text-3xl">
        {title}
      </h2>
      <div className="space-y-4 leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

export default function CompanyProfilePage() {
  return (
    <article className="container-page max-w-4xl py-14 md:py-20">
      <header className="animate-fade-in">
        <p className="eyebrow">Company profile</p>
        <h1 className="mt-3 text-4xl md:text-6xl">Rocoflex Company Profile</h1>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={COMPANY_PROFILE.href} download={COMPANY_PROFILE.fileName} className="btn-primary">
            <DownloadIcon /> Download company profile (PDF)
          </a>
          <a href={COMPANY_PROFILE.href} target="_blank" rel="noopener" className="btn-outline">
            Open in browser
          </a>
        </div>
      </header>

      <div className="mt-14">
        <Section id="about" title="About Us">
          <p>
            Rocoflex (Pvt) Ltd is a design studio founded in Harare, Zimbabwe, specialising in graphic
            design, corporate wear, corporate gifts and packaging. Established in 2004, the company
            brings more than two decades of experience to helping organisations present their brands
            clearly and consistently.
          </p>
          <p>
            As of 2026, Rocoflex has moved its market to the United States, with a new base in Fort
            Worth, Texas. We continue to serve clients internationally.
          </p>
        </Section>

        <Section id="services" title="Our Services">
          <ul className="space-y-3">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <strong className="font-medium text-ink">
                  {s.title === "Corporate gifts & promotional merchandise"
                    ? "Corporate gifts and promotional merchandise"
                    : s.title}
                  :
                </strong>{" "}
                {s.text.charAt(0).toLowerCase() + s.text.slice(1)}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="founder" title="Our Founder">
          <p>
            Mini Katiyo is the owner of Rocoflex and a qualified graphic designer. She worked as a
            graphic design consultant at Art Corporation in Zimbabwe from 1992 to 2001, and went on to
            start Rocoflex in 2004. She carries multiple endorsements across design, packaging,
            marketing and customer service.
          </p>
        </Section>

        <Section id="clients" title="Selected Clients">
          <p>Our experience includes work with:</p>
          <ul className="list-disc space-y-1 pl-5 marker:text-lime">
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>We have also worked with a range of other companies.</p>
        </Section>

        <Section id="why" title="Why Rocoflex">
          <ul className="space-y-3">
            {WHY.map((w) => (
              <li key={w.title}>
                <strong className="font-medium text-ink">{w.title}:</strong>{" "}
                {w.text.charAt(0).toLowerCase() + w.text.slice(1)}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact Us">
          <ContactDetails showPerson className="text-ink" />
        </Section>
      </div>
    </article>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
