"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Info } from "lucide-react";
import type { Post } from "@/lib/blog";
import { blogCopy, t } from "@/content/data";
import { AuthorshipBadge, LangBadge } from "./BlogBadges";
import { Footer } from "./Footer";
import { useLanguage } from "./LanguageProvider";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { Nav } from "./Nav";

export function BlogPostClient({ post }: { post: Post }) {
  const { lang } = useLanguage();

  return (
    <>
      <Nav />
      <main className="flex-1 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-8">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs text-text-faint">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-signal transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t(blogCopy.backToBlog, lang)}</span>
            </Link>
            <span>/</span>
            <span className="truncate">{post.categories[0] ?? "Blog"}</span>
          </div>

          <header className="mb-10 max-w-3xl border-b border-border pb-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <LangBadge postLang={post.lang} />
              <AuthorshipBadge authorship={post.authorship} lang={lang} />
              {post.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded border border-border-strong px-2.5 py-0.5 font-mono text-[10.5px] text-text-dim"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h1 className="mb-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {post.title}
            </h1>

            {post.description ? (
              <p className="mb-5 text-base leading-relaxed text-text-dim">{post.description}</p>
            ) : null}

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-text-faint">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-signal" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-signal" />
                {post.readingTime} {t(blogCopy.minRead, lang)}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-xs text-text-dim">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <p>
                {post.authorship === "ai-assisted"
                  ? t(blogCopy.aiDisclosure, lang)
                  : t(blogCopy.originalDisclosure, lang)}
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_230px]">
            <article className="min-w-0 max-w-3xl">
              {post.headings.length > 0 ? (
                <details className="mb-8 rounded-xl border border-border bg-surface p-4 lg:hidden">
                  <summary className="cursor-pointer font-mono text-xs uppercase tracking-widest text-signal">
                    {t(blogCopy.tocTitle, lang)}
                  </summary>
                  <nav aria-label={t(blogCopy.tocTitle, lang)} className="mt-3 space-y-2 text-xs">
                    {post.headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block leading-snug text-text-dim transition-colors hover:text-signal ${
                          h.level === 3 ? "pl-3 text-[11.5px] text-text-faint" : ""
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </details>
              ) : null}

              <MarkdownRenderer content={post.content} />

              {post.tags.length > 0 ? (
                <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-dim"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>

            {post.headings.length > 0 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-24 rounded-xl border border-border bg-surface p-4">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-signal">
                    {t(blogCopy.tocTitle, lang)}
                  </p>
                  <nav aria-label={t(blogCopy.tocTitle, lang)} className="space-y-2 text-xs">
                    {post.headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block leading-snug text-text-dim transition-colors hover:text-signal ${
                          h.level === 3 ? "pl-3 text-[11.5px] text-text-faint" : ""
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
