import { formatBytes, type Catalog } from "@/lib/catalogs";

/**
 * Link to the original catalog PDF in external storage (see data/catalogs.json).
 * Until the catalogs are uploaded (url is null) it renders a disabled state.
 */
export function CatalogDownloadLink({
  catalog,
  label = "Download PDF",
  variant = "link",
}: {
  catalog: Catalog;
  label?: string;
  variant?: "link" | "button";
}) {
  const size = catalog.sizeBytes ? formatBytes(catalog.sizeBytes) : null;
  const cls = variant === "button" ? "btn-primary w-full sm:w-auto" : "link text-sm";

  if (!catalog.url) {
    return (
      <span className={`${variant === "button" ? "btn border border-line text-ink-soft" : "text-sm text-ink-soft"} cursor-not-allowed`} aria-disabled="true">
        Catalog download coming soon
      </span>
    );
  }

  return (
    <a
      href={catalog.url}
      download={catalog.fileName}
      className={cls}
      aria-label={`${label}: ${catalog.title} ${catalog.year}${size ? `, PDF, ${size}` : ""}`}
    >
      {variant === "button" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {label}
      {size && variant === "link" && <span className="text-ink-soft"> (PDF, {size})</span>}
    </a>
  );
}
