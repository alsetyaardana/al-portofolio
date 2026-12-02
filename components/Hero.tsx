"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { externalLinks, hero, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 + i * 0.08, duration: 0.65, ease: [0.2, 0.7, 0.3, 1] as const },
  }),
};

export function Hero() {
  const { lang } = useLanguage();
  const headlineParts = hero.headlineLines[lang];

  return (
    <section id="top" className="relative overflow-hidden py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12] blur-[120px]"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <div className="relative mx-auto max-w-5xl px-8">
        <h1 className="mb-6 max-w-3xl font-display text-3xl font-semibold leading-[1.15] md:text-4xl lg:text-5xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.2, 0.7, 0.3, 1] }}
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
          transition={{ delay: 0.42, duration: 0.55 }}
          className="mb-4 max-w-[60ch] text-base leading-relaxed text-text-dim"
        >
          {t(hero.lead, lang)}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.55 }}
          className="mb-8 font-mono text-xs text-text-faint"
        >
          status: {t(hero.availability, lang)}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.55 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#experience"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#f5f7fa] transition-transform hover:-translate-y-0.5"
          >
            {t(hero.ctaExperience, lang)}
          </a>
          <Link
            href={externalLinks.proyek}
            className="rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            {t(hero.ctaWork, lang)}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
