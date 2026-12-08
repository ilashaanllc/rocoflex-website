import Link from "next/link";
import { PHONE, SHIPPING_LINE } from "@/lib/site";

/** Closing call to action used at the bottom of Home and About. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="container-page">
      <div className="reveal relative overflow-hidden rounded-3xl bg-ink px-7 py-14 text-white md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 size-72 rounded-full bg-lime/20 blur-3xl md:size-96"
        />
        <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-lime uppercase">Ready when you are</p>
            <h2 id="cta-title" className="mt-4 text-4xl md:text-6xl">
              {SHIPPING_LINE}
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
              Wherever you are, tell us your country and we&apos;ll include shipping in your quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-end lg:flex-row lg:justify-end">
            <Link href="/request-a-quote" className="btn bg-lime text-ink hover:bg-white">
              Request a Quote
            </Link>
            <a href={PHONE.href} className="btn-light">
              Call {PHONE.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
