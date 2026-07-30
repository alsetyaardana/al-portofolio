"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { hero, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.09, duration: 0.7, ease: [0.2, 0.7, 0.3, 1] as const },
  }),
};

export function Hero() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const headlineParts = hero.headlineLines[lang];

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4 font-mono text-sm text-accent"
          >
            // {t(hero.eyebrow, lang)}
          </motion.p>
          <h1 className="mb-6 text-balance font-display text-4xl font-semibold leading-tight md:text-5xl">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.2, 0.7, 0.3, 1] }}
              className="mb-2 block font-body text-lg font-medium text-text-dim md:text-xl"
            >
              Alindra Setya Ardana
            </motion.span>
            {headlineParts.map((part, i) => (
              <motion.span
                key={part}
                custom={i + 1}
                initial="hidden"
                animate="show"
                variants={lineVariants}
                className="block"
              >
                {part}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-3 max-w-[52ch] text-base text-text-dim"
          >
            {t(hero.lead, lang)}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mb-8 font-mono text-xs text-text-faint"
          >
            status: {t(hero.availability, lang)}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.6 }}
            className="flex gap-4"
          >
            <a
              href="#experience"
              className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#0b0e10] transition-transform hover:-translate-y-0.5"
            >
              {t(hero.ctaExperience, lang)}
            </a>
            <a
              href="#work"
              className="rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              {t(hero.ctaWork, lang)}
            </a>
          </motion.div>
        </div>
        <motion.aside
          style={{ y, opacity }}
          aria-label="Foto profil Alindra Setya Ardana"
          className="relative aspect-[447/558] overflow-hidden rounded-lg border border-border-strong bg-surface"
        >
          <Image
            src={hero.photo.src}
            alt={hero.photo.alt}
            width={hero.photo.width}
            height={hero.photo.height}
            priority
            className="h-full w-full object-cover"
          />
        </motion.aside>
      </div>
    </section>
  );
}
