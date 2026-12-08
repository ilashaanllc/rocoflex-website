import Image from "next/image";
import { galleryImage } from "@/lib/catalogs";

/**
 * A catalog photo that fills its (positioned, sized) parent.
 * Colour POP pages have a rainbow frame baked in, so those are zoomed slightly to crop it.
 */
export function Photo({
  slug,
  sizes,
  preload = false,
  className = "",
}: {
  slug: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const img = galleryImage(slug);
  const crop = img.collection === "colour-pop" || img.collection === "milestone" ? "scale-[1.1]" : "";
  return (
    <Image
      src={img.src}
      alt={img.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${crop} ${className}`}
    />
  );
}
