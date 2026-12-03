"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, BookOpen, FileText, LogOut } from "lucide-react";
import type { Book } from "@/content/data";
import type { PostMeta } from "@/lib/blog";
import { BlogManager } from "./BlogManager";
import { BooksManager } from "./BooksManager";

export function AdminDashboardClient({
  username,
  initialPosts,
  initialBooks,
}: {
  username: string;
  initialPosts: PostMeta[];
  initialBooks: Book[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"blog" | "buku">("blog");

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-display text-lg font-semibold">
              Alindra<span className="text-accent">.</span>
            </Link>
            <span className="rounded border border-border-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-signal">
              CMS · {username}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 font-mono text-xs text-text-dim hover:text-text"
            >
              <span>Lihat Web</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-1.5 font-mono text-xs text-text-dim hover:border-red-500/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 flex items-center gap-2 border-b border-border pb-4">
          <button
            type="button"
            onClick={() => setTab("blog")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
              tab === "blog"
                ? "border border-accent/60 bg-accent/15 text-text"
                : "border border-border bg-surface text-text-dim hover:text-text"
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-signal" />
            <span>Blog ({initialPosts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("buku")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
              tab === "buku"
                ? "border border-accent/60 bg-accent/15 text-text"
                : "border border-border bg-surface text-text-dim hover:text-text"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-signal" />
            <span>Buku ({initialBooks.length})</span>
          </button>
        </div>

        {tab === "blog" ? (
          <BlogManager initialPosts={initialPosts} />
        ) : (
          <BooksManager initialBooks={initialBooks} />
        )}
      </main>
    </div>
  );
}
