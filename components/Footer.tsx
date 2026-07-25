"use client";

import Link from "next/link";
import { externalLinks, nav, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-9">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-8 font-mono text-xs text-text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Alindra Setya Ardana. Personal notes, experience, and selected work.</p>
        <div className="flex gap-5">
          <Link href={externalLinks.buku}>{t(nav.buku, lang)}</Link>
          <a href={externalLinks.notes}>{t(nav.catatan, lang)}</a>
        </div>
      </div>
    </footer>
  );
}
