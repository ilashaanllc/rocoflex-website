import type { CSSProperties, ReactNode } from "react";
import { SERVICES } from "@/lib/site";

/*
 * "Fan" of service cards: each card is position: sticky with a slightly larger top offset,
 * so while scrolling the next card slides up over the previous one and they settle into a
 * fanned stack. Pure CSS: no JavaScript, works with keyboard and screen readers as a plain list.
 */

const STYLES = [
  { card: "bg-cream text-ink", num: "text-olive-ink", icon: "border-ink/15", body: "text-ink-soft", rotate: "-2.5deg" },
  { card: "bg-lime text-ink", num: "text-ink/70", icon: "border-ink/20", body: "text-ink/80", rotate: "1.5deg" },
  { card: "bg-olive text-white", num: "text-white/75", icon: "border-white/30", body: "text-white/85", rotate: "-1deg" },
  { card: "bg-ink text-white", num: "text-lime", icon: "border-white/20", body: "text-white/75", rotate: "2deg" },
] as const;

const ICONS: ReactNode[] = [
  // Graphic design: pen nib
  <path key="d" d="M12 3l6 7-6 11-6-11 6-7zm0 0v8m0 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />,
  // Packaging: box
  <path key="p" d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5v-9zM3.5 7.5L12 12l8.5-4.5M12 12v9" />,
  // Corporate wear: shirt
  <path key="w" d="M8 3l-5 3 2 4 2.5-1V21h9V9l2.5 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" />,
  // Gifts: gift box
  <path key="g" d="M4 10h16v11H4V10zm-1-4h18v4H3V6zm9 0v15M12 6c-1-2.5-4.5-3.5-5-1.5S9 6 12 6zm0 0c1-2.5 4.5-3.5 5-1.5S15 6 12 6z" />,
];

export function ServicesStack() {
  return (
    <ol className="relative pb-[8vh]">
      {SERVICES.map((s, i) => {
        const st = STYLES[i % STYLES.length];
        return (
          <li
            key={s.title}
            style={{ "--i": i, "--r": st.rotate } as CSSProperties}
            className="sticky top-[calc(5.5rem+var(--i)*1.1rem)] mb-[18vh] last:mb-0 md:top-[calc(7rem+var(--i)*1.4rem)]"
          >
            <article
              className={`${st.card} flex min-h-[19rem] origin-bottom rotate-[calc(var(--r)*0.5)] flex-col md:rotate-(--r) justify-between rounded-3xl p-7 shadow-xl shadow-ink/10 transition-[rotate,translate] duration-500 ease-out hover:-translate-y-1 hover:rotate-0 md:min-h-[22rem] md:p-10`}
            >
              <div className="flex items-start justify-between">
                <span className={`font-serif text-5xl leading-none md:text-6xl ${st.num}`}>0{i + 1}</span>
                <span
                  aria-hidden="true"
                  className={`flex size-14 items-center justify-center rounded-full border ${st.icon}`}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    {ICONS[i % ICONS.length]}
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="max-w-md text-3xl leading-tight md:text-4xl">{s.title}</h3>
                <p className={`mt-3 max-w-md leading-relaxed ${st.body}`}>{s.text}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
