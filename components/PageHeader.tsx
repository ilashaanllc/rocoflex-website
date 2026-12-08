import type { ReactNode } from "react";
import { Photo } from "@/components/Photo";

export function PageHeader({
  eyebrow,
  title,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  /** Optional gallery image slug shown beside the title on wider screens. */
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-cream-soft">
      <div
        className={`container-page grid items-center gap-10 py-14 md:py-20 ${
          image ? "md:grid-cols-[1.3fr_1fr] lg:gap-16" : ""
        }`}
      >
        <div className="animate-fade-in">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl lg:text-7xl">{title}</h1>
          {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden aspect-[5/4] animate-fade-in overflow-hidden rounded-2xl bg-cream [animation-delay:120ms] md:block">
            <Photo slug={image} sizes="(min-width: 1152px) 440px, 38vw" />
          </div>
        )}
      </div>
    </section>
  );
}
