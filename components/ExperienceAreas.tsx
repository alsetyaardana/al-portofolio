"use client";

import { experienceAreas, experienceSection, t } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup, RevealItem } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export function ExperienceAreas() {
  const { lang } = useLanguage();
  return (
    <section id="experience" className="border-t border-border py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-8">
        <SectionHeading kicker={t(experienceSection.kicker, lang)} title={t(experienceSection.title, lang)}>
          {t(experienceSection.intro, lang)}
        </SectionHeading>
        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experienceAreas.map((area) => (
            <RevealItem key={area.title.id}>
              <article className="h-full rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong hover:-translate-y-0.5 duration-200">
                <h3 className="mb-2 text-[15px] font-semibold">{t(area.title, lang)}</h3>
                <p className="text-[13.5px] text-text-dim">{t(area.desc, lang)}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
