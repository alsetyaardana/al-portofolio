"use client";

import { about, t } from "@/content/data";
import { Reveal } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export function About() {
  const { lang } = useLanguage();
  return (
    <section id="about" className="border-t border-border py-20 md:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-8 md:grid-cols-[0.6fr_1fr]">
        <Reveal>
          <p className="mb-3.5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-signal">
            <span aria-hidden="true" className="inline-block h-px w-[18px] bg-signal" />
            {t(about.kicker, lang)}
          </p>
          <h2 className="font-display text-2xl font-semibold">{t(about.title, lang)}</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4">
          {about.paragraphs[lang].map((p) => (
            <p key={p} className="text-[15.5px] text-text-dim">
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
