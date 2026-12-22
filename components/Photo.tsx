import Image from "next/image";
import { galleryImage } from "@/lib/catalogs";

/**
 * A catalog photo that fills its (positioned, sized) parent.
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
  return (
    <Image
      src={img.src}
      alt={img.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${className}`}
    />
  );
}
