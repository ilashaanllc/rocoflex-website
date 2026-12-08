import Link from "next/link";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/CtaBand";
import { ServicesStack } from "@/components/ServicesStack";
import { catalogs, SHOWCASE } from "@/lib/catalogs";
import { CLIENTS, COMPANY } from "@/lib/site";

const STATS = [
  { value: "20+", label: "Years of experience" },
  { value: String(COMPANY.founded), label: "Founded in Harare, Zimbabwe" },
  { value: String(catalogs.length), label: "Product collections" },
  { value: "Worldwide", label: "International shipping" },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-page grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="animate-fade-in">
            <p className="eyebrow">{COMPANY.fullName} · Since {COMPANY.founded}</p>
            <h1 className="mt-5 text-5xl leading-[1.02] md:text-7xl">
              Design, packaging &amp; merchandise that <em className="text-olive-ink">carry your brand</em>.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
              Over 20 years of experience helping organisations present their brands clearly and
              consistently, from design to the finished product.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/gallery" className="btn-primary">
                View Gallery
              </Link>
              <Link href="/request-a-quote" className="btn-outline">
                Request a Quote
              </Link>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-md animate-fade-in [animation-delay:150ms] lg:mr-0">
            <div aria-hidden="true" className="absolute top-10 -left-3 aspect-[2/3] w-1/2 bg-cream sm:-left-6 md:top-14 md:-left-8" />
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Photo slug={SHOWCASE.hero} preload sizes="(min-width: 1024px) 448px, 90vw" />
            </div>
            <figcaption className="relative mt-5 flex items-center gap-3 text-xs tracking-[0.2em] text-ink-soft uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-olive" />
              From the {SHOWCASE.heroCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Rocoflex at a glance" className="border-y border-line">
        <div className="container-page">
        <dl className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 bg-white px-4 py-8 first:pl-0 sm:px-6 md:py-10 [&:nth-child(3)]:pl-0 lg:[&:nth-child(3)]:pl-6">
              <dt className="text-sm text-ink-soft">{s.label}</dt>
              <dd className="order-first font-serif text-3xl sm:text-4xl md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      {/* Services: sticky "fan" of cards, one per service */}
      <section aria-labelledby="services-title" className="container-page py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="reveal lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">What we do</p>
            <h2 id="services-title" className="mt-3 text-4xl md:text-5xl">
              One studio, from idea to finished product
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
              Design, packaging, apparel and merchandise, handled together so your brand looks the same
              everywhere it appears.
            </p>
            <Link href="/about" className="link mt-6 inline-block text-sm">
              About Rocoflex
            </Link>
          </div>
          <ServicesStack />
        </div>
      </section>

      {/* Collections */}
      <section aria-labelledby="collections-title" className="bg-cream-soft py-20 md:py-28">
        <div className="container-page">
          <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Product catalogs</p>
              <h2 id="collections-title" className="mt-3 text-4xl md:text-5xl">
                Explore the collections
              </h2>
            </div>
            <Link href="/downloads" className="link text-sm">
              Download the full catalogs
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
            {catalogs.map((c, i) => (
              <li key={c.slug} className={`reveal ${i % 2 ? "md:mt-16" : ""}`}>
                <Link
                  href={`/gallery?collection=${c.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-cream"
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <Photo slug={SHOWCASE.collections[c.slug]} sizes="(min-width: 768px) 560px, 92vw" />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white md:p-8">
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] text-white/80 uppercase">
                        Collection · {c.year}
                      </p>
                      <h3 className="mt-2 text-3xl md:text-4xl">{c.name}</h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-lime group-hover:text-ink"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder & clients */}
      <section aria-labelledby="founder-title" className="container-page py-20 md:py-28">
        <div className="reveal grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
            <Photo slug={SHOWCASE.founder} sizes="(min-width: 768px) 460px, 92vw" />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="founder-title" className="mt-3 text-4xl md:text-5xl">
              Founded by a designer, built on two decades of craft
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              {COMPANY.contactPerson} worked as a graphic design consultant from 1992 before founding
              Rocoflex in {COMPANY.foundedIn.split(",")[0]} in {COMPANY.founded}. Today the studio is
              based in Fort Worth, Texas, and continues to serve clients internationally.
            </p>
            <p className="mt-10 text-sm text-ink-soft">Selected clients</p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 font-serif text-2xl md:text-3xl">
              {CLIENTS.map((c, i) => (
                <li key={c} className="flex items-baseline gap-3">
                  {c.includes("(FAO)") ? "FAO" : c}
                  {i < CLIENTS.length - 1 && (
                    <span aria-hidden="true" className="text-lime">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/about" className="link mt-8 inline-block text-sm">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
