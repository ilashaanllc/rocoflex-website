import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ContactDetails } from "@/components/ContactDetails";
import { NAV, PARTNER_LINE, SHIPPING_LINE } from "@/lib/site";
import logo from "@/public/brand/logo.png";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="mt-20 border-t border-line bg-cream-soft">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Rocoflex Design Studio, home" className="inline-block">
            <Image src={logo} alt="Rocoflex Design Studio" sizes="200px" className="h-auto w-44" />
          </Link>
          <p className="mt-6 max-w-xs font-serif text-xl leading-snug text-ink">{PARTNER_LINE}</p>
          <p className="mt-2 text-sm text-ink-soft">{SHIPPING_LINE}</p>
        </div>

        <div>
          <h2 className="eyebrow font-sans">Contact</h2>
          <ContactDetails className="mt-4 text-sm text-ink" />
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow font-sans">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-soft transition-colors hover:text-olive-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-soft sm:flex-row sm:justify-between">
          <p>© {year} Rocoflex. All rights reserved.</p>
          <p>Rocoflex Design Studio · Fort Worth, Texas</p>
        </div>
      </div>
    </footer>
  );
}
