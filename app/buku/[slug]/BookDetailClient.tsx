"use client";

import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { type Book, bookDetailPage, t } from "@/content/data";
import { useLanguage } from "@/components/LanguageProvider";

export function BookDetailClient({ book }: { book: Book }) {
  const { lang } = useLanguage();

  return (
    <>
      <Nav />
      <main className="flex-1">
        <nav aria-label="Breadcrumb" className="border-b border-border py-4">
          <div className="mx-auto max-w-5xl px-8 font-mono text-xs text-text-faint">
            <Link href="/">{t(bookDetailPage.breadcrumbHome, lang)}</Link> /{" "}
            <Link href="/buku">{t(bookDetailPage.breadcrumbBuku, lang)}</Link> / {t(book.title, lang)}
          </div>
        </nav>

        <section className="border-b border-border py-16 md:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-8 md:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-signal">
                {t(book.eyebrow, lang)}
              </p>
              <h1 className="mb-5 font-display text-4xl font-semibold">{t(book.title, lang)}</h1>
              <p className="mb-5 max-w-[56ch] text-base text-text-dim">{t(book.lead, lang)}</p>
              <blockquote className="mb-7 border-l-2 border-accent pl-4 italic text-text">
                &ldquo;{t(book.quote, lang)}&rdquo;
              </blockquote>
              <div className="flex flex-wrap gap-4">
                <a
                  href={book.pdf}
                  download
                  className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#0b0e10]"
                >
                  {t(bookDetailPage.downloadCta, lang)} ↓
                </a>
                <a
                  href="#daftar-isi"
                  className="rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
                >
                  {t(bookDetailPage.tocCta, lang)}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Image
                src={book.cover.src}
                alt={book.cover.alt}
                width={book.cover.width}
                height={book.cover.height}
                priority
                unoptimized={book.cover.src.startsWith("/api/")}
                className="mx-auto w-[200px] rounded border border-border-strong"
              />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mx-auto mt-10 max-w-5xl px-8">
            <div className="rounded-lg border border-border bg-surface p-6">
              <h3 className="mb-5 font-display text-base font-semibold">
                {t(bookDetailPage.detailTitle, lang)}
              </h3>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.penulis, lang)}
                  </dt>
                  <dd className="text-sm">{book.details.penulis}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.bahasa, lang)}
                  </dt>
                  <dd className="text-sm">{t(book.details.bahasa, lang)}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.format, lang)}
                  </dt>
                  <dd className="text-sm">{book.details.format}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.ukuran, lang)}
                  </dt>
                  <dd className="text-sm">{book.details.ukuran}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.bab, lang)}
                  </dt>
                  <dd className="text-sm">{t(book.details.bab, lang)}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-wide text-text-faint">
                    {t(bookDetailPage.detailLabels.harga, lang)}
                  </dt>
                  <dd className="text-sm text-signal">{t(book.details.harga, lang)}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </section>

        <section id="ringkasan" className="border-b border-border py-16 md:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-8 md:grid-cols-[0.6fr_1fr]">
            <Reveal>
              <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-signal">
                {t(bookDetailPage.ringkasanKicker, lang)}
              </p>
              <h2 className="font-display text-2xl font-semibold">
                {t(bookDetailPage.ringkasanTitle, lang)}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-4">
              {book.summary[lang].map((p) => (
                <p key={p} className="text-[15px] text-text-dim">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="untuk-siapa" className="border-b border-border py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-8">
            <Reveal className="mb-10 max-w-[62ch]">
              <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-signal">
                {t(bookDetailPage.untukSiapaKicker, lang)}
              </p>
              <h2 className="mb-3.5 font-display text-2xl font-semibold">
                {t(bookDetailPage.untukSiapaTitle, lang)}
              </h2>
              <p className="text-[15px] text-text-dim">{t(bookDetailPage.untukSiapaIntro, lang)}</p>
            </Reveal>
            <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {book.audiences.map((a) => (
                <RevealItem key={a.title.id}>
                  <article className="h-full rounded-lg border border-border bg-surface p-5">
                    <h3 className="mb-2 text-[15px] font-semibold">{t(a.title, lang)}</h3>
                    <p className="text-[13.5px] text-text-dim">{t(a.desc, lang)}</p>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section id="daftar-isi" className="border-b border-border py-16 md:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-8 md:grid-cols-[0.6fr_1fr]">
            <Reveal>
              <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-signal">
                {t(bookDetailPage.daftarIsiKicker, lang)}
              </p>
              <h2 className="font-display text-2xl font-semibold">
                {t(bookDetailPage.daftarIsiTitle, lang)}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6">
              {book.toc.map((section) => (
                <div key={section.part.id}>
                  <p className="mb-2 text-sm font-medium text-text">{t(section.part, lang)}</p>
                  <ol className="list-decimal space-y-1 pl-5 text-[15px] text-text-dim">
                    {section.chapters[lang].map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ol>
                </div>
              ))}
              <p className="text-[13.5px] text-text-faint">{t(book.tocNote, lang)}</p>
            </Reveal>
          </div>
        </section>

        <section id="tentang-penulis" className="py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-8">
            <Reveal>
              <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-signal">
                {t(bookDetailPage.tentangPenulisKicker, lang)}
              </p>
              <h2 className="mb-4 font-display text-2xl font-semibold">{book.author.name}</h2>
              <p className="mb-6 max-w-[65ch] text-[15px] text-text-dim">{t(book.author.bio, lang)}</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={book.pdf}
                  download
                  className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#0b0e10]"
                >
                  {t(bookDetailPage.downloadCta, lang)} ↓
                </a>
                <Link href="/about" className="border-b border-border-strong text-sm">
                  {t(bookDetailPage.bacaProfil, lang)} →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
