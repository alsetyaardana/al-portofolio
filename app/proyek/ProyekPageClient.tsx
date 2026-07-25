"use client";

import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { projects, workSection, t } from "@/content/data";
import { useLanguage } from "@/components/LanguageProvider";

export function ProyekPageClient() {
  const { lang } = useLanguage();
  return (
    <>
      <Nav />
      <main className="flex-1 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-8">
          <SectionHeading kicker={t(workSection.kicker, lang)} title={t(workSection.allTitle, lang)}>
            {t(workSection.allIntro, lang)}
          </SectionHeading>

          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <RevealItem key={project.slug}>
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface">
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
                    <div className="mb-3 flex gap-2.5">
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
                      <b className="font-medium text-text">{t(workSection.labelSolusi, lang)}</b>{" "}
                      {t(project.solusi, lang)}
                    </p>
                    <div className="mt-auto pt-3 font-mono text-[11px] text-signal">{project.tags}</div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </main>
      <Footer />
    </>
  );
}
