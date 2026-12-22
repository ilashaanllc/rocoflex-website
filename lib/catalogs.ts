import catalogsJson from "@/data/catalogs.json";
import galleryJson from "@/data/gallery.json";

/**
 * Catalog metadata. URLs point at external storage (Vercel Blob by default).
 * To move to another host (e.g. Cloudflare R2), change only the `url` values
 * in data/catalogs.json. scripts/upload-catalogs rewrites them automatically.
 */
export type Catalog = {
  slug: CollectionSlug;
  name: string;
  title: string;
  year: string;
  sourceFile: string;
  fileName: string;
  sizeBytes: number;
  url: string | null;
  uploadedAt: string | null;
};

export type CollectionSlug = "alex-varga" | "andy-cartwright" | "colour-pop" | "milestone";

export type GalleryImage = {
  collection: CollectionSlug;
  slug: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  page: number;
};

export const catalogs = (catalogsJson as { catalogs: Catalog[] }).catalogs;
export const gallery = galleryJson as GalleryImage[];

export const COLLECTION_SLUGS = catalogs.map((c) => c.slug);

export function getCatalog(slug: string): Catalog | undefined {
  return catalogs.find((c) => c.slug === slug);
}

export function isCollectionSlug(v: string | null | undefined): v is CollectionSlug {
  return !!v && (COLLECTION_SLUGS as string[]).includes(v);
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${Math.round(bytes / (1024 * 1024))} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export const COMPANY_PROFILE = {
  title: "Rocoflex Company Profile",
  href: "/downloads/Rocoflex-Company-Profile-v2.pdf",
  fileName: "Rocoflex-Company-Profile-v2.pdf",
} as const;

/** Look up a gallery image by slug (e.g. "milestone-p43-1-clean"). Throws at build time if it was removed. */
export function galleryImage(slug: string): GalleryImage {
  const img = gallery.find((g) => g.slug === slug);
  if (!img) throw new Error(`Gallery image "${slug}" not found in data/gallery.json`);
  return img;
}

/**
 * Hand-picked lifestyle photos used as artwork across the site (home hero, collection cards,
 * page headers). If a catalog is replaced, re-pick slugs here after re-running extract-images.
 */
export const SHOWCASE = {
  hero: "andy-cartwright-p51-1",
  heroCaption: "Andy Cartwright Collection",
  collections: {
    "alex-varga": "alex-varga-p46-1",
    "andy-cartwright": "andy-cartwright-p47-1",
    "colour-pop": "colour-pop-p04-1-clean",
    milestone: "milestone-p43-1-clean",
  } satisfies Record<CollectionSlug, string>,
  founder: "andy-cartwright-p57-1",
  about: "andy-cartwright-p63-1",
  quote: "andy-cartwright-p58-1",
  profile: "andy-cartwright-p60-1",
} as const;
