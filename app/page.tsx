import Image from "next/image";
import Link from "next/link";
import { catalogs } from "@/lib/catalogs";
import { COMPANY, SERVICES, SHIPPING_LINE } from "@/lib/site";
import logo from "@/public/brand/logo.png";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-page flex animate-fade-in flex-col items-center py-16 text-center md:py-24">
          <h1 className="sr-only">Rocoflex Design Studio</h1>
          <Image
            src={logo}
            alt="Rocoflex Design Studio. Graphic Design, Packaging, Promotional Merchandise"
            preload
            sizes="(min-width: 768px) 560px, 88vw"
            className="h-auto w-full max-w-[560px]"
          />
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-soft">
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
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="container-page py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-title" className="mt-3 text-3xl md:text-4xl">
              One studio, from idea to finished product
            </h2>
          </div>
          <Link href="/about" className="link text-sm">
            About Rocoflex
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="bg-white p-7">
              <span className="font-serif text-lg text-olive-ink">0{i + 1}</span>
              <h3 className="mt-3 text-2xl leading-snug">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Collections */}
      <section aria-labelledby="collections-title" className="bg-cream-soft py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Product catalogs</p>
              <h2 id="collections-title" className="mt-3 text-3xl md:text-4xl">
                Explore the collections
              </h2>
            </div>
            <Link href="/downloads" className="link text-sm">
              Download the full catalogs
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogs.map((c) => (
              <li key={c.slug}>
                <Link href={`/gallery?collection=${c.slug}`} className="group block">
                  <div className="relative aspect-[10/9] overflow-hidden rounded-md bg-cream">
                    <Image
                      src={`/covers/${c.slug}.webp`}
                      alt={`${c.title} catalog cover`}
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 text-2xl transition-colors group-hover:text-olive-ink">{c.name}</h3>
                  <p className="text-sm text-ink-soft">
                    {c.year} · View in gallery <span aria-hidden="true">→</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shipping */}
      <section className="container-page py-20 text-center">
        <p className="font-serif text-4xl md:text-5xl">{SHIPPING_LINE}</p>
        <p className="mx-auto mt-4 max-w-lg text-ink-soft">
          Founded in {COMPANY.foundedIn.split(",")[0]} in {COMPANY.founded}, now based in Fort Worth,
          Texas, and serving clients around the world.
        </p>
        <Link href="/request-a-quote" className="btn-primary mt-8">
          Request a Quote
        </Link>
      </section>
    </>
  );
}
