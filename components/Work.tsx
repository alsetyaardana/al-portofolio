"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { getTopPicks, projects, externalLinks, workSection, t } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const slides = getTopPicks(projects);
const COUNT = slides.length;

export function Work() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(COUNT - 1, Math.max(0, Math.floor(v * COUNT)));
    setActive(idx);
  });

  const current = slides[active];

  return (
    <section id="work" className="border-t border-border py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-8">
        <SectionHeading kicker={t(workSection.kicker, lang)} title={t(workSection.title, lang)}>
          {t(workSection.homeIntro, lang)}
        </SectionHeading>
      </div>

      <div ref={containerRef} style={{ height: `${COUNT * 100}vh` }} className="relative">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 px-8 md:grid-cols-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-strong bg-surface md:order-1"
              >
                <Image
                  src={current.image.src}
                  alt={current.image.alt}
                  fill
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
                className="md:order-2"
              >
                <span className="mb-4 block font-mono text-sm text-accent">
                  {String(active + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
                </span>
                <div className="mb-4 flex gap-2.5">
                  <span className="rounded border border-border-strong px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-text-dim">
                    {t(current.type, lang)}
                  </span>
                  <span className="rounded border border-signal-dim px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-signal">
                    {t(current.status, lang)}
                  </span>
                </div>
                <h3 className="mb-4 font-display text-3xl font-semibold md:text-4xl">
                  {t(current.title, lang)}
                </h3>
                <p className="mb-3 text-sm text-text-dim">
                  <b className="font-medium text-text">{t(workSection.labelKonteks, lang)}</b>{" "}
                  {t(current.konteks, lang)}
                </p>
                <p className="mb-3 text-sm text-text-dim">
                  <b className="font-medium text-text">{t(workSection.labelRole, lang)}</b> {t(current.role, lang)}
                </p>
                <p className="mb-3 text-sm text-text-dim">
                  <b className="font-medium text-text">{t(workSection.labelSolusi, lang)}</b>{" "}
                  {t(current.solusi, lang)}
                </p>
                <div className="font-mono text-[11.5px] text-signal">{current.tags}</div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((s, i) => (
              <i
                key={s.slug}
                className={`h-1 w-6 rounded-full transition-colors duration-300 ${
                  i === active ? "bg-accent" : "bg-border-strong"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-8">
        <Link
          href={externalLinks.proyek}
          className="inline-block rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
        >
          {t(workSection.viewAll, lang)} ↗
        </Link>
      </div>
    </section>
  );
}
