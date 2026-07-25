"use client";

import { presalesRoles, presalesSection, t } from "@/content/data";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup, RevealItem } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export function PresalesRoles() {
  const { lang } = useLanguage();
  return (
    <section className="border-t border-border py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-8">
        <SectionHeading kicker={t(presalesSection.kicker, lang)} title={t(presalesSection.title, lang)}>
          {t(presalesSection.intro, lang)}
        </SectionHeading>
        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {presalesRoles.map((role, i) => (
            <RevealItem key={role.title.id}>
              <article className="h-full rounded-lg border border-border bg-surface p-5">
                <span className="mb-3 block font-mono text-xs text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-[15px] font-semibold">{t(role.title, lang)}</h3>
                <p className="text-[13.5px] text-text-dim">{t(role.desc, lang)}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
