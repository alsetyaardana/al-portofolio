"use client";

import { PenLine, Sparkles } from "lucide-react";
import type { PostAuthorship, PostLang } from "@/lib/blog";
import { blogCopy, t, type Lang } from "@/content/data";

const LANG_LABEL: Record<PostLang, string> = {
  id: "ID",
  en: "EN",
  zh: "中文",
};

export function LangBadge({ postLang }: { postLang: PostLang }) {
  return (
    <span className="inline-flex items-center rounded border border-border-strong bg-surface-2 px-2 py-0.5 font-mono text-[10.5px] tracking-wider text-text-dim">
      {LANG_LABEL[postLang]}
    </span>
  );
}

export function AuthorshipBadge({
  authorship,
  lang,
}: {
  authorship: PostAuthorship;
  lang: Lang;
}) {
  if (authorship === "original") {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-accent">
        <PenLine className="h-3 w-3" />
        {t(blogCopy.badgeOriginal, lang)}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded border border-signal-dim bg-signal/10 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-signal">
      <Sparkles className="h-3 w-3" />
      {t(blogCopy.badgeAi, lang)}
    </span>
  );
}
