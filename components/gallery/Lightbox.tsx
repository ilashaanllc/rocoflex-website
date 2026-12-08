"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { GalleryImage } from "@/lib/catalogs";

/**
 * Accessible lightbox on a native <dialog>: focus is trapped, Esc closes,
 * arrow keys and horizontal swipes move within the current collection.
 */
export function Lightbox({
  items,
  index,
  collectionName,
  onIndex,
  onClose,
}: {
  items: GalleryImage[];
  index: number;
  collectionName: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];
  const count = items.length;
  const prev = () => onIndex((index - 1 + count) % count);
  const next = () => onIndex((index + 1) % count);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  // Close when the route is hidden by <Activity> during client navigation.
  useLayoutEffect(() => {
    const d = ref.current;
    return () => d?.close();
  }, []);

  if (!item) return null;

  return (
    <dialog
      ref={ref}
      aria-label={`${collectionName} gallery`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm sm:px-6">
        <p aria-live="polite">
          <span className="font-medium">{collectionName}</span>
          <span className="text-white/70">
            {" "}
            · {index + 1} / {count}
          </span>
        </p>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10"
          autoFocus
        >
          <span className="sr-only">Close</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          quality={80}
          sizes="100vw"
          className="h-auto max-h-full w-auto max-w-full animate-fade-in object-contain"
        />
        {count > 1 && (
          <>
            <NavButton side="left" onClick={prev} label="Previous image" />
            <NavButton side="right" onClick={next} label="Next image" />
          </>
        )}
      </div>

      <p className="px-4 py-4 text-center text-sm text-white/80 sm:px-6">{item.alt}</p>
    </dialog>
  );
}

function NavButton({ side, onClick, label }: { side: "left" | "right"; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-lime hover:text-ink sm:inline-flex ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      <span className="sr-only">{label}</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={side === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
