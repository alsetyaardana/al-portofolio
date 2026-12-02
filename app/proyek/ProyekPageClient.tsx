"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, workSection, t } from "@/content/data";
import { useLanguage } from "@/components/LanguageProvider";

type FilterCategory = "all" | "professional" | "personal";

export function ProyekPageClient() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterCategory>("all");

  const tabs: { key: FilterCategory; label: string }[] = [
    { key: "all", label: t(workSection.filterAll, lang) },
    { key: "professional", label: t(workSection.filterPro, lang) },
    { key: "personal", label: t(workSection.filterPersonal, lang) },
  ];

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <Nav />
      <main className="flex-1 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-8">
          <SectionHeading kicker={t(workSection.kicker, lang)} title={t(workSection.allTitle, lang)}>
            {t(workSection.allIntro, lang)}
          </SectionHeading>

          <div className="mb-8 flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`relative rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "text-text"
                      : "border border-border bg-surface text-text-dim hover:border-border-strong hover:text-text"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-lg border border-accent/60 bg-accent/15"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-border-strong"
              >
                <div className="relative aspect-[16/10] w-full border-b border-border">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded border border-border-strong px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-text-dim">
                      {t(project.type, lang)}
                    </span>
                    <span className="rounded border border-signal-dim px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-signal">
                      {t(project.status, lang)}
                    </span>
                  </div>
                  <h3 className="mb-2.5 font-display text-lg font-semibold">{t(project.title, lang)}</h3>
                  <p className="mb-2.5 text-sm text-text-dim">
                    <b className="font-medium text-text">{t(workSection.labelKonteks, lang)}</b>{" "}
                    {t(project.konteks, lang)}
                  </p>
                  <p className="mb-2.5 text-sm text-text-dim">
                    <b className="font-medium text-text">{t(workSection.labelRole, lang)}</b>{" "}
                    {t(project.role, lang)}
                  </p>
                  <p className="mb-2.5 text-sm text-text-dim">
                    <b className="font-medium text-text">{t(workSection.labelSolusi, lang)}</b>{" "}
                    {t(project.solusi, lang)}
                  </p>
                  <div className="mt-auto pt-3 font-mono text-[11px] text-signal">{project.tags}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
