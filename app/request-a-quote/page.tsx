import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { PageHeader } from "@/components/PageHeader";
import { SHOWCASE } from "@/lib/catalogs";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a quote for promotional merchandise, corporate gifts, corporate wear or packaging from Rocoflex. We ship internationally.",
  alternates: { canonical: "/request-a-quote" },
};

export default function RequestQuotePage() {
  return (
    <>
      <PageHeader eyebrow="Contact" image={SHOWCASE.quote} title="Request a Quote">
        <p>
          <strong className="font-medium text-ink">We ship internationally.</strong> Tell us your
          country and we&apos;ll include shipping in your quote.
        </p>
      </PageHeader>

      <div className="container-page grid gap-14 py-14 lg:grid-cols-[1fr_320px]">
        <QuoteForm />

        <aside aria-labelledby="call-us" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg bg-cream-soft p-7">
            <h2 id="call-us" className="text-2xl">
              Prefer to call?
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              Speak to us directly about your project, quantities or deadlines.
            </p>
            <ContactDetails showPerson className="mt-6 text-sm text-ink" />
          </div>
        </aside>
      </div>
    </>
  );
}
