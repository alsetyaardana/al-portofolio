"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import type { PostAuthorship, PostLang, PostMeta } from "@/lib/blog";
import { blogCopy, t } from "@/content/data";
import { AuthorshipBadge, LangBadge } from "./BlogBadges";
import { Footer } from "./Footer";
import { useLanguage } from "./LanguageProvider";
import { Nav } from "./Nav";
import { SectionHeading } from "./SectionHeading";

type AuthorshipFilter = "all" | PostAuthorship;
type LangFilter = "all" | PostLang;

export function BlogListClient({ posts }: { posts: PostMeta[] }) {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [authorship, setAuthorship] = useState<AuthorshipFilter>("all");
  const [category, setCategory] = useState<string>("all");
  const [postLang, setPostLang] = useState<LangFilter>("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of posts) {
      for (const c of p.categories) set.add(c);
    }
    return Array.from(set).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (authorship !== "all" && p.authorship !== authorship) return false;
      if (postLang !== "all" && p.lang !== postLang) return false;
      if (category !== "all" && !p.categories.includes(category)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        p.categories.some((cat) => cat.toLowerCase().includes(q))
      );
    });
  }, [posts, query, authorship, postLang, category]);

  const authorshipTabs: { key: AuthorshipFilter; label: string }[] = [
    { key: "all", label: t(blogCopy.filterAll, lang) },
    { key: "original", label: t(blogCopy.filterOriginal, lang) },
    { key: "ai-assisted", label: t(blogCopy.filterAi, lang) },
  ];

  const langTabs: { key: LangFilter; label: string }[] = [
    { key: "all", label: t(blogCopy.allLangs, lang) },
    { key: "id", label: "ID" },
    { key: "en", label: "EN" },
    { key: "zh", label: "中文" },
  ];

  return (
    <>
      <Nav />
      <main className="flex-1 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-8">
          <SectionHeading kicker={t(blogCopy.kicker, lang)} title={t(blogCopy.title, lang)}>
            {t(blogCopy.intro, lang)}
          </SectionHeading>

          {/* Search & Filters */}
          <div className="mb-10 space-y-4 rounded-xl border border-border bg-surface p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-signal" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(blogCopy.searchPlaceholder, lang)}
                  className="w-full rounded-lg border border-border-strong bg-surface-2 py-2.5 pl-10 pr-4 text-sm text-text placeholder:text-text-faint focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {authorshipTabs.map((tab) => {
                  const active = authorship === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setAuthorship(tab.key)}
                      className={`relative rounded-lg px-3 py-2 font-mono text-xs transition-colors ${
                        active
                          ? "text-text"
                          : "border border-border bg-surface-2/60 text-text-dim hover:text-text"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="blog-authorship-pill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-lg border border-accent/60 bg-accent/15"
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-border/80 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    category === "all"
                      ? "bg-accent/20 text-signal ring-1 ring-accent/50"
                      : "bg-surface-2 text-text-dim hover:text-text"
                  }`}
                >
                  {t(blogCopy.allCategories, lang)}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      category === cat
                        ? "bg-accent/20 text-signal ring-1 ring-accent/50"
                        : "bg-surface-2 text-text-dim hover:text-text"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {langTabs.map((lt) => (
                  <button
                    key={lt.key}
                    type="button"
                    onClick={() => setPostLang(lt.key)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      postLang === lt.key
                        ? "bg-signal/20 text-signal ring-1 ring-signal/50"
                        : "bg-surface-2 text-text-dim hover:text-text"
                    }`}
                  >
                    {lt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Post List */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-10 text-center font-mono text-xs text-text-faint">
              {t(blogCopy.emptyState, lang)}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filtered.map((post) => (
                <motion.article
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <LangBadge postLang={post.lang} />
                    <AuthorshipBadge authorship={post.authorship} lang={lang} />
                    <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-text-faint">
                      <Clock className="h-3 w-3" />
                      {post.readingTime} {t(blogCopy.minRead, lang)}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="mb-2 block">
                    <h2 className="font-display text-lg font-semibold leading-snug text-text transition-colors group-hover:text-signal">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-text-dim">
                    {post.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-3.5 font-mono text-[11px]">
                    <span className="text-text-faint">
                      {post.date}
                      {post.categories[0] ? ` · ${post.categories[0]}` : ""}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      <span>{lang === "id" ? "Baca" : "Read"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
