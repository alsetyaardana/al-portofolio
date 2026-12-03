"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, FileText, FolderKanban, Search, User, X } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { type Book, externalLinks, nav, projects, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

type CommandItem = {
  id: string;
  group: "page" | "project" | "post" | "book";
  title: string;
  subtitle: string;
  href: string;
};

export function CommandHubPalette({
  open,
  onClose,
  posts,
  books,
}: {
  open: boolean;
  onClose: () => void;
  posts: PostMeta[];
  books: Book[];
}) {
  const { lang } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [
      {
        id: "page-proyek",
        group: "page",
        title: t(nav.proyek, lang),
        subtitle: lang === "id" ? "Daftar studi kasus & eksperimen AI" : "Case studies & AI experiments",
        href: externalLinks.proyek,
      },
      {
        id: "page-blog",
        group: "page",
        title: t(nav.blog, lang),
        subtitle: lang === "id" ? "Catatan teknis & tulisan personal" : "Technical notes & personal writing",
        href: externalLinks.blog,
      },
      {
        id: "page-buku",
        group: "page",
        title: t(nav.buku, lang),
        subtitle: lang === "id" ? "Ebook gratis PDF" : "Free PDF ebooks",
        href: externalLinks.buku,
      },
      {
        id: "page-about",
        group: "page",
        title: t(nav.about, lang),
        subtitle: lang === "id" ? "Profil, peran presales, pengalaman & kontak" : "Profile, presales role, experience & contact",
        href: externalLinks.about,
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "project",
      title: t(p.title, lang),
      subtitle: `${t(p.type, lang)} · ${p.tags}`,
      href: externalLinks.proyek,
    }));

    const postItems: CommandItem[] = posts.map((p) => ({
      id: `post-${p.slug}`,
      group: "post",
      title: p.title,
      subtitle: `${p.lang.toUpperCase()} · ${p.authorship === "ai-assisted" ? "AI-Assisted" : "Original"} · ${p.categories.join(", ")}`,
      href: `/blog/${p.slug}`,
    }));

    const bookItems: CommandItem[] = books.map((b) => ({
      id: `book-${b.slug}`,
      group: "book",
      title: t(b.title, lang),
      subtitle: t(b.eyebrow, lang),
      href: `/buku/${b.slug}`,
    }));

    return [...pages, ...projectItems, ...bookItems, ...postItems];
  }, [lang, posts, books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  const iconFor = (group: CommandItem["group"]) => {
    switch (group) {
      case "project":
        return <FolderKanban className="h-4 w-4 text-accent" />;
      case "post":
        return <FileText className="h-4 w-4 text-signal" />;
      case "book":
        return <BookOpen className="h-4 w-4 text-accent" />;
      default:
        return <User className="h-4 w-4 text-signal" />;
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-bg/75 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-signal" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Cari halaman, proyek, artikel blog, atau buku..."
                    : "Search pages, projects, blog articles, or books..."
                }
                className="w-full bg-transparent text-sm text-text placeholder:text-text-faint focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded p-1 text-text-faint hover:bg-surface-2 hover:text-text"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-text-faint">
                  {lang === "id" ? "Tidak ada hasil yang cocok." : "No matching results."}
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      setQuery("");
                      router.push(item.href);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-2"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {iconFor(item.group)}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-text">{item.title}</p>
                        <p className="truncate font-mono text-[11px] text-text-faint">{item.subtitle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-text-faint" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
