"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Eye,
  ImagePlus,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { Post, PostAuthorship, PostLang, PostMeta } from "@/lib/blog";
import { AuthorshipBadge, LangBadge } from "@/components/BlogBadges";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

type FormState = {
  originalSlug?: string;
  title: string;
  slug: string;
  date: string;
  description: string;
  categoriesText: string;
  tagsText: string;
  lang: PostLang;
  authorship: PostAuthorship;
  draft: boolean;
  content: string;
};

function makeEmptyForm(): FormState {
  return {
    title: "",
    slug: "",
    date: new Date().toISOString().slice(0, 10),
    description: "",
    categoriesText: "Insight & Journal",
    tagsText: "",
    lang: "id",
    authorship: "original",
    draft: false,
    content: "## Pendahuluan\n\nTulis isi artikel di sini...\n",
  };
}

function slugifyTitle(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function BlogManager({ initialPosts }: { initialPosts: PostMeta[] }) {
  const [posts, setPosts] = useState<PostMeta[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<FormState | null>(null);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function refreshList() {
    const res = await fetch("/api/admin/posts");
    if (res.ok) {
      const data = (await res.json()) as { posts: PostMeta[] };
      setPosts(data.posts);
    }
  }

  async function openEdit(slug: string) {
    setFeedback(null);
    const res = await fetch(`/api/admin/posts/${slug}`);
    if (!res.ok) {
      setFeedback({ type: "err", msg: "Gagal memuat artikel." });
      return;
    }
    const { post } = (await res.json()) as { post: Post };
    setEditing({
      originalSlug: post.slug,
      title: post.title,
      slug: post.slug,
      date: post.date,
      description: post.description,
      categoriesText: post.categories.join(", "),
      tagsText: post.tags.join(", "),
      lang: post.lang,
      authorship: post.authorship,
      draft: post.draft,
      content: post.content,
    });
    setPreview(false);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: editing.title,
      slug: editing.slug || slugifyTitle(editing.title),
      date: editing.date,
      description: editing.description,
      categories: editing.categoriesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      tags: editing.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      lang: editing.lang,
      authorship: editing.authorship,
      draft: editing.draft,
      content: editing.content,
    };

    try {
      const url = editing.originalSlug
        ? `/api/admin/posts/${editing.originalSlug}`
        : "/api/admin/posts";
      const method = editing.originalSlug ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { post?: Post; error?: string };
      if (!res.ok || !data.post) {
        setFeedback({ type: "err", msg: data.error || "Gagal menyimpan artikel." });
        setSaving(false);
        return;
      }

      await refreshList();
      setEditing({ ...editing, originalSlug: data.post.slug, slug: data.post.slug });
      setFeedback({ type: "ok", msg: `Tersimpan (${data.post.slug}).` });
    } catch {
      setFeedback({ type: "err", msg: "Terjadi kesalahan jaringan." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string, title: string) {
    if (!window.confirm(`Hapus artikel "${title}"?`)) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/posts/${slug}`, { method: "DELETE" });
    if (res.ok) {
      await refreshList();
      if (editing?.originalSlug === slug) setEditing(null);
      setFeedback({ type: "ok", msg: "Artikel dihapus." });
    } else {
      setFeedback({ type: "err", msg: "Gagal menghapus artikel." });
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    setFeedback(null);

    const form = new FormData();
    form.append("file", file);
    form.append("kind", "blog");

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setFeedback({ type: "err", msg: data.error || "Upload gambar gagal." });
        return;
      }

      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const snippet = `\n![${alt}](${data.url})\n`;
      const el = textareaRef.current;
      if (el) {
        const start = el.selectionStart ?? editing.content.length;
        const end = el.selectionEnd ?? editing.content.length;
        const next =
          editing.content.slice(0, start) + snippet + editing.content.slice(end);
        setEditing({ ...editing, content: next });
      } else {
        setEditing({ ...editing, content: editing.content + snippet });
      }
      setFeedback({ type: "ok", msg: "Gambar berhasil diupload & disisipkan." });
    } catch {
      setFeedback({ type: "err", msg: "Gagal mengupload gambar." });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">
              {editing.originalSlug ? "Edit Artikel" : "Artikel Baru"}
            </h2>
            <p className="font-mono text-xs text-text-faint">
              {editing.slug ? `/blog/${editing.slug}` : "Slug otomatis dari judul"}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {editing.originalSlug && !editing.draft ? (
              <Link
                href={`/blog/${editing.originalSlug}`}
                target="_blank"
                className="inline-flex items-center gap-1 rounded-lg border border-border-strong px-3 py-2 font-mono text-xs text-text-dim hover:text-text"
              >
                <span>Lihat Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-2 font-mono text-xs text-text-dim hover:text-text"
            >
              <X className="h-3.5 w-3.5" />
              <span>Tutup</span>
            </button>
          </div>
        </div>

        {feedback ? (
          <div
            className={`rounded-lg border px-4 py-2.5 text-xs ${
              feedback.type === "ok"
                ? "border-accent/40 bg-accent/10 text-signal"
                : "border-red-500/40 bg-red-500/10 text-red-300"
            }`}
          >
            {feedback.msg}
          </div>
        ) : null}

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Judul</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing((prev) =>
                    prev
                      ? {
                          ...prev,
                          title,
                          slug: prev.originalSlug ? prev.slug : slugifyTitle(title),
                        }
                      : null
                  );
                }}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Slug URL</label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Tanggal</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Bahasa</label>
              <select
                value={editing.lang}
                onChange={(e) => setEditing({ ...editing, lang: e.target.value as PostLang })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
              >
                <option value="id">ID — Indonesia</option>
                <option value="en">EN — English</option>
                <option value="zh">中文 — Mandarin</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Penanda Penulis</label>
              <select
                value={editing.authorship}
                onChange={(e) =>
                  setEditing({ ...editing, authorship: e.target.value as PostAuthorship })
                }
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
              >
                <option value="original">Original (Tulisan Sendiri)</option>
                <option value="ai-assisted">AI-Assisted</option>
              </select>
            </div>

            <div className="flex items-end pb-2">
              <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-text-dim">
                <input
                  type="checkbox"
                  checked={editing.draft}
                  onChange={(e) => setEditing({ ...editing, draft: e.target.checked })}
                  className="h-4 w-4 accent-accent"
                />
                <span>Simpan sebagai Draft</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Kategori (pisahkan koma)
              </label>
              <input
                type="text"
                value={editing.categoriesText}
                onChange={(e) => setEditing({ ...editing, categoriesText: e.target.value })}
                placeholder="Insight & Journal, AI & Automation"
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Tags (pisahkan koma)
              </label>
              <input
                type="text"
                value={editing.tagsText}
                onChange={(e) => setEditing({ ...editing, tagsText: e.target.value })}
                placeholder="network, security, catatan"
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-text-dim">Ringkasan / SEO Description</label>
            <textarea
              rows={2}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 text-sm text-text focus:border-accent focus:outline-none"
            />
          </div>

          {/* Markdown Toolbar & Body */}
          <div className="overflow-hidden rounded-xl border border-border-strong bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreview(false)}
                  className={`rounded px-2.5 py-1 font-mono text-xs ${
                    !preview ? "bg-accent/20 text-signal" : "text-text-dim hover:text-text"
                  }`}
                >
                  Markdown
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(true)}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-xs ${
                    preview ? "bg-accent/20 text-signal" : "text-text-dim hover:text-text"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-surface-2 px-3 py-1 font-mono text-xs text-text transition-colors hover:border-accent/60 disabled:opacity-50"
                >
                  <ImagePlus className="h-3.5 w-3.5 text-signal" />
                  <span>{uploading ? "Mengupload..." : "Upload & Sisipkan Gambar"}</span>
                </button>
              </div>
            </div>

            {preview ? (
              <div className="min-h-[360px] p-6">
                <MarkdownRenderer content={editing.content} />
              </div>
            ) : (
              <textarea
                ref={textareaRef}
                rows={18}
                required
                value={editing.content}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                className="w-full bg-surface-2/40 p-4 font-mono text-xs leading-relaxed text-text focus:outline-none"
              />
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-[#f5f7fa] transition-opacity hover:opacity-95 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Menyimpan..." : "Simpan Artikel"}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  const filtered = posts.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari artikel..."
          className="w-full rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm text-text placeholder:text-text-faint focus:border-accent focus:outline-none sm:max-w-xs"
        />
        <button
          type="button"
          onClick={() => {
            setFeedback(null);
            setEditing(makeEmptyForm());
            setPreview(false);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-[#f5f7fa]"
        >
          <Plus className="h-4 w-4" />
          <span>Tulis Artikel Baru</span>
        </button>
      </div>

      {feedback ? (
        <div
          className={`rounded-lg border px-4 py-2.5 text-xs ${
            feedback.type === "ok"
              ? "border-accent/40 bg-accent/10 text-signal"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {feedback.msg}
        </div>
      ) : null}

      <div className="divide-y divide-border rounded-xl border border-border bg-surface">
        {filtered.map((post) => (
          <div
            key={post.slug}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <LangBadge postLang={post.lang} />
                <AuthorshipBadge authorship={post.authorship} lang="id" />
                {post.draft ? (
                  <span className="rounded border border-yellow-500/40 bg-yellow-500/10 px-2 py-0.5 font-mono text-[10px] uppercase text-yellow-300">
                    Draft
                  </span>
                ) : null}
                <span className="font-mono text-[11px] text-text-faint">{post.date}</span>
              </div>
              <p className="truncate font-display text-base font-medium text-text">{post.title}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {!post.draft ? (
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="rounded-lg border border-border-strong p-2 text-text-dim hover:text-text"
                  title="Buka halaman"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null}
              <button
                type="button"
                onClick={() => openEdit(post.slug)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-1.5 font-mono text-xs text-text-dim hover:border-accent/60 hover:text-text"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(post.slug, post.title)}
                className="rounded-lg border border-border-strong p-2 text-text-dim hover:border-red-500/50 hover:text-red-400"
                title="Hapus"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
