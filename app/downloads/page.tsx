import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CatalogDownloadLink } from "@/components/CatalogDownloadLink";
import { PageHeader } from "@/components/PageHeader";
import { catalogs, COMPANY_PROFILE, formatBytes, SHOWCASE } from "@/lib/catalogs";
import emblem from "@/public/brand/emblem.png";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Download the full Rocoflex product catalogs (Alex Varga, Andy Cartwright, Colour POP, Milestone) and the company profile as PDF.",
  alternates: { canonical: "/downloads" },
};

const LARGE_FILE = 50 * 1024 * 1024;

export default function DownloadsPage() {
  return (
    <>
      <PageHeader eyebrow="Downloads" image={SHOWCASE.downloads} title="Catalogs & company profile">
        <p>
          Full product catalogs as supplied, in PDF. Some files are large, so we recommend
          downloading over Wi-Fi.
        </p>
      </PageHeader>

      <section aria-label="Catalogs" className="container-page py-14">
        <ul className="grid gap-8 sm:grid-cols-2">
          {catalogs.map((c) => (
            <li key={c.slug} className="flex flex-col overflow-hidden rounded-lg border border-line">
              <Link href={`/gallery?collection=${c.slug}`} className="group relative block aspect-[10/9] bg-cream">
                <Image
                  src={`/covers/${c.slug}.webp`}
                  alt={`${c.title} ${c.year}, catalog cover`}
                  fill
                  sizes="(min-width: 1152px) 540px, (min-width: 640px) 46vw, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-3xl">{c.name}</h2>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-ink-soft">
                  <dt>Year</dt>
                  <dd className="text-ink">{c.year}</dd>
                  <dt>File</dt>
                  <dd className="text-ink">
                    PDF{c.sizeBytes ? `, ${formatBytes(c.sizeBytes)}` : ""}
                  </dd>
                </dl>
                {c.sizeBytes >= LARGE_FILE && (
                  <p className="mt-3 text-sm text-ink-soft">
                    Full catalog, {formatBytes(c.sizeBytes)}. Large file, may take a while to download.
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 sm:mt-auto">
                  <CatalogDownloadLink catalog={c} variant="button" />
                  <Link href={`/gallery?collection=${c.slug}`} className="link text-sm">
                    View in gallery
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="profile-title" className="container-page">
        <div className="flex flex-col items-start gap-6 rounded-lg bg-cream px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <Image src={emblem} alt="" sizes="72px" className="size-16 shrink-0" />
          <div className="flex-1">
            <h2 id="profile-title" className="text-3xl">
              {COMPANY_PROFILE.title}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">About us, services, founder, clients and contact. PDF, 33 KB.</p>
          </div>
          <a href={COMPANY_PROFILE.href} download={COMPANY_PROFILE.fileName} className="btn-primary">
            Download PDF
          </a>
        </div>
      </section>
    </>
  );
}
