import Link from "next/link";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/CtaBand";
import { catalogs, SHOWCASE } from "@/lib/catalogs";
import { CLIENTS, COMPANY, SERVICES } from "@/lib/site";

const STATS = [
  { value: "20+", label: "Years of experience" },
  { value: String(COMPANY.founded), label: "Founded in Harare, Zimbabwe" },
  { value: String(catalogs.length), label: "Product collections" },
  { value: "Worldwide", label: "International shipping" },
] as const;

export default function HomePage() {
  const [heroMain, heroTop, heroBottom] = SHOWCASE.hero;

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

          <div className="relative grid animate-fade-in grid-cols-[1.35fr_1fr] gap-3 [animation-delay:120ms] sm:gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
              <Photo slug={heroMain} preload sizes="(min-width: 1024px) 330px, 55vw" />
            </div>
            <div className="grid gap-3 pt-10 sm:gap-4 sm:pt-16">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream">
                <Photo slug={heroTop} preload sizes="(min-width: 1024px) 240px, 40vw" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream">
                <Photo slug={heroBottom} sizes="(min-width: 1024px) 240px, 40vw" />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-3 flex size-28 flex-col items-center justify-center rounded-full bg-lime text-center text-ink shadow-lg shadow-ink/10 sm:-left-6 sm:size-32"
            >
              <span className="font-serif text-4xl leading-none">20+</span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.18em] uppercase">years</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Rocoflex at a glance" className="border-y border-line">
        <div className="container-page">
        <dl className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 bg-white px-4 py-8 first:pl-0 sm:px-6 md:py-10 [&:nth-child(3)]:pl-0 lg:[&:nth-child(3)]:pl-6">
              <dt className="text-sm text-ink-soft">{s.label}</dt>
              <dd className="font-serif text-3xl sm:text-4xl md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="reveal container-page py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-title" className="mt-3 text-4xl md:text-5xl">
              One studio, from idea to finished product
            </h2>
            <Link href="/about" className="link mt-6 inline-block text-sm">
              About Rocoflex
            </Link>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {SERVICES.map((s, i) => (
              <li
                key={s.title}
                className="group grid gap-2 py-7 transition-colors sm:grid-cols-[64px_1fr_1.2fr] sm:items-baseline sm:gap-6"
              >
                <span className="font-serif text-lg text-olive-ink">0{i + 1}</span>
                <h3 className="text-2xl leading-snug transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                  {s.title}
                </h3>
                <p className="leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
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
