"use client";

import { useState } from "react";
import Link from "next/link";
import { externalLinks, nav, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

export function Nav() {
  const { lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = (
    <>
      <Link href={externalLinks.proyek} onClick={() => setOpen(false)}>
        {t(nav.proyek, lang)}
      </Link>
      <Link href={externalLinks.buku} onClick={() => setOpen(false)}>
        {t(nav.buku, lang)}
      </Link>
      <a href={externalLinks.notes}>{t(nav.catatan, lang)}</a>
      <Link href={externalLinks.kontak} onClick={() => setOpen(false)}>
        {t(nav.kontak, lang)}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4"
      >
        <a href="/#top" className="font-display text-lg font-semibold">
          Alindra<span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-4 text-sm text-text-dim md:gap-6">
          <div className="hidden gap-6 md:flex">{links}</div>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Ganti bahasa / Switch language"
            className="rounded border border-border-strong px-2.5 py-1 font-mono text-xs text-text"
          >
            <span className={lang === "id" ? "text-accent" : ""}>ID</span>
            <span className="mx-1 text-text-faint">/</span>
            <span className={lang === "en" ? "text-accent" : ""}>EN</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded border border-border-strong md:hidden"
          >
            <span
              className={`block h-px w-4 bg-text transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-4 bg-text transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>
      {open ? (
        <div
          id="mobile-nav"
          className="flex flex-col gap-4 border-t border-border px-8 py-5 text-sm text-text-dim md:hidden"
        >
          {links}
        </div>
      ) : null}
    </header>
  );
}
