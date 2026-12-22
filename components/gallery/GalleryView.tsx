"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { catalogs, gallery, isCollectionSlug, type CollectionSlug, type GalleryImage } from "@/lib/catalogs";
import { CatalogDownloadLink } from "@/components/CatalogDownloadLink";
import { Lightbox } from "./Lightbox";

type Active = CollectionSlug | "all";

/** In the "All" view each collection shows a preview; the filtered view shows everything. */
const PREVIEW_COUNT = 9;

export function GalleryFromParams() {
  const param = useSearchParams().get("collection");
  return <GalleryView active={isCollectionSlug(param) ? param : "all"} />;
}

const byCollection = new Map<CollectionSlug, GalleryImage[]>(
  catalogs.map((c) => [c.slug, gallery.filter((g) => g.collection === c.slug)]),
);

export function GalleryView({ active }: { active: Active }) {
  const [open, setOpen] = useState<{ collection: CollectionSlug; index: number } | null>(null);
  const shown = active === "all" ? catalogs : catalogs.filter((c) => c.slug === active);

  // Switching filter while scrolled down: bring the new collection's heading back into view,
  // just below the sticky bar (offset = scroll-mt on the section).
  const previous = useRef(active);
  const first = shown[0].slug;
  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    const section = document.getElementById(first);
    if (section && section.getBoundingClientRect().top < 144) section.scrollIntoView();
  }, [active, first]);

  return (
    <div className="container-page pb-10 md:pb-14">
      <nav
        aria-label="Filter by collection"
        className="sticky top-16 z-30 -mx-5 border-b border-line bg-white/90 px-5 backdrop-blur md:top-20 md:mx-0 md:px-0"
      >
        <ul className="flex gap-7 overflow-x-auto [scrollbar-width:none] md:gap-10">
          {[{ slug: "all" as const, name: "All", count: gallery.length }, ...catalogs.map((c) => ({ slug: c.slug, name: c.name, count: byCollection.get(c.slug)?.length ?? 0 }))].map((c) => {
            const isActive = active === c.slug;
            return (
              <li key={c.slug} className="shrink-0">
                <Link
                  href={c.slug === "all" ? "/gallery" : `/gallery?collection=${c.slug}`}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex min-h-14 items-baseline gap-1.5 pt-4 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:transition-colors ${
                    isActive ? "text-ink after:bg-lime" : "text-ink-soft after:bg-transparent hover:text-olive-ink"
                  }`}
                >
                  <span className="font-serif text-xl">{c.name}</span>
                  <span className="text-xs text-ink-soft tabular-nums">({c.count})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {shown.map((c) => {
        const items = byCollection.get(c.slug) ?? [];
        const visible = active === "all" ? items.slice(0, PREVIEW_COUNT) : items;
        const firstSection = c.slug === shown[0].slug;
        return (
          <section key={c.slug} aria-labelledby={`h-${c.slug}`} id={c.slug} className="mt-16 scroll-mt-36 first-of-type:mt-10 md:mt-24 md:scroll-mt-40">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id={`h-${c.slug}`} className="text-4xl md:text-5xl">
                  {c.name}
                </h2>
                <p className="mt-2 text-xs tracking-[0.2em] text-ink-soft uppercase">
                  Collection {c.year} · {items.length} images
                </p>
              </div>
              <CatalogDownloadLink catalog={c} label="Download this catalog" />
            </div>

            <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {visible.map((img, i) => (
                <li key={img.slug} className="mb-5 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setOpen({ collection: c.slug, index: i })}
                    className="group relative block w-full overflow-hidden bg-cream text-left"
                    aria-label={`Enlarge: ${img.alt}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 1024px) 370px, (min-width: 640px) 46vw, 92vw"
                      preload={firstSection && i < 3}
                      className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-end justify-end bg-linear-to-t from-ink/45 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full bg-white/90 text-ink">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M4 10V4h6M20 14v6h-6M4 4l6 6M20 20l-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {visible.length < items.length && (
              <div className="mt-4 flex justify-center">
                <Link href={`/gallery?collection=${c.slug}`} className="btn-outline">
                  View all {items.length} {c.name} images <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </section>
        );
      })}

      {open && (
        <Lightbox
          items={byCollection.get(open.collection) ?? []}
          index={open.index}
          collectionName={catalogs.find((c) => c.slug === open.collection)?.name ?? ""}
          onIndex={(index) => setOpen({ ...open, index })}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
