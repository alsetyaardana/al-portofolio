"use client";

import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { type Book, bukuListPage, t } from "@/content/data";
import { useLanguage } from "@/components/LanguageProvider";

export function BukuPageClient({ books }: { books: Book[] }) {
  const { lang } = useLanguage();
  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="border-b border-border py-20 md:py-24">
          <div className="mx-auto max-w-5xl px-8">
            <Reveal>
              <p className="mb-3.5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-signal">
                <span aria-hidden="true" className="inline-block h-px w-[18px] bg-signal" />
                {t(bukuListPage.kicker, lang)}
              </p>
              <h1 className="mb-4 max-w-[24ch] font-display text-4xl font-semibold">
                {t(bukuListPage.title, lang)}
              </h1>
              <p className="max-w-[56ch] text-base text-text-dim">{t(bukuListPage.intro, lang)}</p>
            </Reveal>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-5xl px-8">
            <div className="grid grid-cols-1 gap-8">
              {books.map((book) => (
                <Reveal key={book.slug}>
                  <article className="grid grid-cols-1 gap-8 rounded-lg border border-border bg-surface p-6 sm:grid-cols-[180px_1fr] sm:p-8">
                    <Link href={`/buku/${book.slug}`} className="mx-auto sm:mx-0">
                      <Image
                        src={book.cover.src}
                        alt={book.cover.alt}
                        width={book.cover.width}
                        height={book.cover.height}
                        unoptimized={book.cover.src.startsWith("/api/")}
                        className="w-[160px] rounded border border-border-strong sm:w-[180px]"
                      />
                    </Link>
                    <div>
                      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-signal">
                        {t(bukuListPage.ebookLabel, lang)}
                      </p>
                      <h2 className="mb-3 font-display text-2xl font-semibold">
                        <Link href={`/buku/${book.slug}`}>{t(book.title, lang)}</Link>
                      </h2>
                      <p className="mb-5 text-sm text-text-dim">{book.summary[lang][0].slice(0, 180)}…</p>
                      <div className="flex flex-wrap gap-4">
                        <Link
                          href={`/buku/${book.slug}`}
                          className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-[#0b0e10]"
                        >
                          {t(bukuListPage.readMore, lang)}
                        </Link>
                        <a
                          href={book.pdf}
                          download
                          className="rounded-md border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2"
                        >
                          {t(bukuListPage.download, lang)}
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
