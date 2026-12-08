import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CLIENTS, SHIPPING_LINE, WHY } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Rocoflex is a design studio founded in Harare, Zimbabwe in 2004 by graphic designer Mini Katiyo. Now based in Fort Worth, Texas, serving clients internationally.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title="Over two decades of helping brands look their best">
        <p>
          Rocoflex is a design studio founded in Harare, Zimbabwe in 2004, specialising in graphic
          design, packaging, corporate wear and corporate gifts. As of 2026 we are based in Fort Worth,
          Texas, and continue to serve clients internationally.
        </p>
      </PageHeader>

      <section className="container-page grid gap-12 py-20 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">Our founder</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Mini Katiyo</h2>
          <p className="mt-1 text-ink-soft">Founder &amp; Creative Director</p>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            Rocoflex was founded by Mini Katiyo, a qualified graphic designer. She worked as a graphic
            design consultant at Art Corporation in Zimbabwe from 1992 to 2001, and went on to start
            Rocoflex in 2004.
          </p>
          <p>
            She carries multiple endorsements across design, packaging, marketing and customer
            service, and leads every project with the same care for clear, consistent branding.
          </p>
        </div>
      </section>

      <section aria-labelledby="clients-title" className="bg-cream-soft py-20">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Selected clients</p>
            <h2 id="clients-title" className="mt-3 text-3xl md:text-4xl">
              Trusted by organisations large and small
            </h2>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {CLIENTS.map((c) => (
                <li key={c} className="py-4 font-serif text-2xl">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-soft">…among other companies.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="container-page py-20">
        <p className="eyebrow">Why Rocoflex</p>
        <h2 id="why-title" className="mt-3 text-3xl md:text-4xl">
          Experience, integrated services, international reach
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {WHY.map((w) => (
            <li key={w.title} className="border-t-2 border-lime pt-6">
              <h3 className="text-2xl">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-cream px-8 py-10 md:flex-row md:items-center md:px-12">
          <div>
            <h2 className="text-3xl">{SHIPPING_LINE}</h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              Wherever you are, tell us your country and we&apos;ll include shipping in your quote.
            </p>
          </div>
          <Link href="/request-a-quote" className="btn-primary shrink-0">
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
