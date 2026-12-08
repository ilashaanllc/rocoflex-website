"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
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

  return (
    <div className="container-page py-10 md:py-14">
      <nav aria-label="Filter by collection" className="sticky top-16 z-30 -mx-5 bg-white/90 px-5 py-3 backdrop-blur md:top-20 md:mx-0 md:px-0">
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all" as const, name: "All" }, ...catalogs].map((c) => {
            const isActive = active === c.slug;
            return (
              <li key={c.slug} className="shrink-0">
                <Link
                  href={c.slug === "all" ? "/gallery" : `/gallery?collection=${c.slug}`}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors ${
                    isActive
                      ? "border-lime bg-lime text-ink"
                      : "border-ink/15 text-ink-soft hover:border-olive hover:text-olive-ink"
                  }`}
                >
                  {c.name}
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
          <section key={c.slug} aria-labelledby={`h-${c.slug}`} className="mt-10 first-of-type:mt-6">
            <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-end">
              <div>
                <h2 id={`h-${c.slug}`} className="text-3xl md:text-4xl">
                  {c.name}
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  {c.year} · {items.length} images
                </p>
              </div>
              <CatalogDownloadLink catalog={c} label="Download this catalog" />
            </div>

            <ul className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
              {visible.map((img, i) => (
                <li key={img.slug} className="mb-4 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setOpen({ collection: c.slug, index: i })}
                    className="group block w-full text-left"
                    aria-label={`Enlarge: ${img.alt}`}
                  >
                    <span className="block overflow-hidden rounded-md bg-cream">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1024px) 370px, (min-width: 640px) 46vw, 92vw"
                        preload={firstSection && i < 3}
                        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </span>
                    <span className="mt-1.5 block text-xs tracking-wide text-ink-soft">{c.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            {visible.length < items.length && (
              <Link href={`/gallery?collection=${c.slug}`} className="btn-outline mt-2">
                View all {items.length} {c.name} images
              </Link>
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
