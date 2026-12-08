import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SHOWCASE } from "@/lib/catalogs";
import { GalleryFromParams, GalleryView } from "@/components/gallery/GalleryView";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse products from the Rocoflex collections: Alex Varga, Andy Cartwright, Colour POP and Milestone. Download the full catalogs.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" image={SHOWCASE.gallery} title="Product collections">
        <p>
          A selection of products from our current catalogs. Filter by collection, open any image for
          a closer look, or download the full catalog.
        </p>
      </PageHeader>
      {/* The filter lives in the URL (?collection=…). The fallback is the prerendered "All" view. */}
      <Suspense fallback={<GalleryView active="all" />}>
        <GalleryFromParams />
      </Suspense>
    </>
  );
}
