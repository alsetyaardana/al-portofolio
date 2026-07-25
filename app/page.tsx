"use client";

import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { PresalesRoles } from "@/components/PresalesRoles";
import { ExperienceAreas } from "@/components/ExperienceAreas";
import { Work } from "@/components/Work";
import { CtaBand } from "@/components/CtaBand";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { externalLinks, ctaNotes, ctaBooks, t } from "@/content/data";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { lang } = useLanguage();

  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <PresalesRoles />
        <ExperienceAreas />
        <Work />
        <CtaBand
          kicker={t(ctaNotes.kicker, lang)}
          title={t(ctaNotes.title, lang)}
          action={
            <a
              href={externalLinks.notes}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              {t(ctaNotes.action, lang)} ↗
            </a>
          }
        >
          {t(ctaNotes.body, lang)}
        </CtaBand>
        <CtaBand
          kicker={t(ctaBooks.kicker, lang)}
          title={t(ctaBooks.title, lang)}
          action={
            <Link
              href={externalLinks.buku}
              className="inline-block rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#0b0e10]"
            >
              {t(ctaBooks.action, lang)} ↗
            </Link>
          }
        >
          {t(ctaBooks.body, lang)}
        </CtaBand>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
