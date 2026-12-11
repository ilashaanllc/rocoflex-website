import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ContactDetails } from "@/components/ContactDetails";
import { COMPANY, NAV, PARTNER_LINE, SHIPPING_LINE, SOURCING } from "@/lib/site";
import emblem from "@/public/brand/emblem.png";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-page">
        {/* Top: brand + call to action */}
        <div className="flex flex-col gap-10 border-b border-white/10 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="flex items-center gap-5">
            <Link href="/" aria-label="Rocoflex Design Studio, home" className="shrink-0">
              <Image src={emblem} alt="" sizes="80px" className="size-16 md:size-20" />
            </Link>
            <div>
              <p className="font-serif text-3xl leading-tight md:text-4xl">{COMPANY.fullName}</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-white/60 uppercase">{COMPANY.tagline}</p>
            </div>
          </div>
          <Link href="/request-a-quote" className="btn shrink-0 self-start bg-lime text-ink hover:bg-white md:self-auto">
            Request a Quote
          </Link>
        </div>

        {/* Middle: details */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-lime uppercase">{SOURCING.title}</h2>
            <p className="mt-4 max-w-xs font-serif text-2xl leading-snug">{PARTNER_LINE}</p>
            <p className="mt-3 text-sm text-white/60">{SHIPPING_LINE}</p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-lime uppercase">Contact</h2>
            <ContactDetails tone="dark" className="mt-4 text-sm text-white/80" />
          </div>

          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-lime uppercase">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm lg:grid-cols-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 transition-colors hover:text-lime">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {year} Rocoflex. All rights reserved.</p>
          <p>Rocoflex Design Studio · Fort Worth, Texas</p>
        </div>
      </div>
    </footer>
  );
}
