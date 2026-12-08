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
  href: "/downloads/rocoflex-company-profile.pdf",
  fileName: "rocoflex-company-profile.pdf",
} as const;
