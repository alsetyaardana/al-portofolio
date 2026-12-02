"use client";

import Link from "next/link";
import { externalLinks, nav, socialLinks, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-9">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-8 font-mono text-xs text-text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Alindra Setya Ardana</p>
        <div className="flex flex-wrap gap-5">
          <Link href={externalLinks.proyek} className="transition-colors hover:text-text">
            {t(nav.proyek, lang)}
          </Link>
          <Link href={externalLinks.blog} className="transition-colors hover:text-text">
            {t(nav.blog, lang)}
          </Link>
          <Link href={externalLinks.buku} className="transition-colors hover:text-text">
            {t(nav.buku, lang)}
          </Link>
          <Link href={externalLinks.about} className="transition-colors hover:text-text">
            {t(nav.about, lang)}
          </Link>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            LinkedIn
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
