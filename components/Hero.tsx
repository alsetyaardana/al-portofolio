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
      className="relative overflow-hidden py-14 md:py-20"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-[15%] -translate-y-1/2 rounded-full opacity-[0.15] blur-[120px]"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <div className="relative mx-auto grid max-w-5xl grid-cols-1 gap-x-16 gap-y-8 px-8 md:grid-cols-[1.15fr_0.85fr]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-2 font-mono text-sm text-accent md:col-span-2"
        >
          // {t(hero.eyebrow, lang)}
        </motion.p>
        <div>
          <h1 className="mb-6 font-display text-2xl font-semibold leading-[1.15] md:text-3xl lg:text-4xl">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.2, 0.7, 0.3, 1] }}
              className="mb-3 block font-body text-lg font-medium text-text-dim md:text-xl"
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
            className="max-w-[52ch] text-base text-text-dim"
          >
            {t(hero.lead, lang)}
          </motion.p>
        </div>
        <motion.aside
          style={{ y, opacity }}
          aria-label="Foto profil Alindra Setya Ardana"
          className="relative aspect-[941/927] w-full self-auto overflow-hidden rounded-lg border border-border-strong bg-surface md:aspect-auto md:w-auto md:self-stretch"
        >
          <Image
            src={hero.photo.src}
            alt={hero.photo.alt}
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            priority
            className="object-cover object-top"
          />
        </motion.aside>
        <div className="md:col-span-2">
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
      </div>
    </section>
  );
}
