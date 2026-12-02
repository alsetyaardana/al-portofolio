"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { externalLinks, nav, t } from "@/content/data";
import { useCommand } from "./CommandProvider";
import { useLanguage } from "./LanguageProvider";

export function Nav() {
  const { lang, toggleLang } = useLanguage();
  const command = useCommand();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const items = [
    { href: externalLinks.proyek, label: t(nav.proyek, lang) },
    { href: externalLinks.blog, label: t(nav.blog, lang) },
    { href: externalLinks.buku, label: t(nav.buku, lang) },
    { href: externalLinks.about, label: t(nav.about, lang) },
  ];

  const renderLinks = (mobile = false) =>
    items.map((item) => {
      const active =
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(`${item.href}/`));
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setOpen(false)}
          className={`transition-colors ${
            active
              ? "font-medium text-accent"
              : mobile
                ? "text-text-dim hover:text-text"
                : "hover:text-text"
          }`}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4"
      >
        <Link href="/" className="font-display text-lg font-semibold">
          Alindra<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-3 text-sm text-text-dim md:gap-6">
          <div className="hidden items-center gap-6 md:flex">{renderLinks()}</div>
          {command ? (
            <button
              type="button"
              onClick={command.openCommand}
              aria-label="Cari halaman, proyek, atau artikel"
              className="flex items-center gap-2 rounded border border-border-strong bg-surface/70 px-2.5 py-1 font-mono text-xs text-text-dim transition-colors hover:border-accent/60 hover:text-text"
            >
              <Search className="h-3.5 w-3.5 text-signal" />
              <span className="hidden sm:inline">Ctrl K</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Ganti bahasa / Switch language"
            className="rounded border border-border-strong px-2.5 py-1 font-mono text-xs text-text transition-colors hover:border-accent/60"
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
          {renderLinks(true)}
        </div>
      ) : null}
    </header>
  );
}
