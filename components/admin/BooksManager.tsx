"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileUp,
  ImagePlus,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { Book } from "@/content/data";

type BookForm = {
  originalSlug?: string;
  slug: string;
  titleId: string;
  titleEn: string;
  eyebrowId: string;
  eyebrowEn: string;
  leadId: string;
  leadEn: string;
  quoteId: string;
  quoteEn: string;
  summaryId: string;
  summaryEn: string;
  penulis: string;
  bahasaId: string;
  bahasaEn: string;
  format: string;
  ukuran: string;
  babId: string;
  babEn: string;
  hargaId: string;
  hargaEn: string;
  coverSrc: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  pdf: string;
  tocNoteId: string;
  tocNoteEn: string;
  authorBioId: string;
  authorBioEn: string;
  audiences: { titleId: string; titleEn: string; descId: string; descEn: string }[];
  toc: { partId: string; partEn: string; chaptersId: string; chaptersEn: string }[];
};

function makeEmptyBook(): BookForm {
  return {
    slug: "",
    titleId: "",
    titleEn: "",
    eyebrowId: "Buku · Ebook Gratis",
    eyebrowEn: "Book · Free Ebook",
    leadId: "",
    leadEn: "",
    quoteId: "",
    quoteEn: "",
    summaryId: "",
    summaryEn: "",
    penulis: "Alindra Setya Ardana",
    bahasaId: "Indonesia",
    bahasaEn: "Indonesian",
    format: "PDF (Ebook)",
    ukuran: "± 1 MB",
    babId: "",
    babEn: "",
    hargaId: "Gratis",
    hargaEn: "Free",
    coverSrc: "",
    coverWidth: 800,
    coverHeight: 1130,
    coverAlt: "",
    pdf: "",
    tocNoteId: "",
    tocNoteEn: "",
    authorBioId:
      "Presales Engineer & Technology Builder yang menulis langsung dari pengalaman kerja dan eksperimen di lapangan.",
    authorBioEn:
      "Presales Engineer & Technology Builder writing directly from hands-on work experience and field experiments.",
    audiences: [{ titleId: "", titleEn: "", descId: "", descEn: "" }],
    toc: [{ partId: "Bagian 1", partEn: "Part 1", chaptersId: "", chaptersEn: "" }],
  };
}

function bookToForm(book: Book): BookForm {
  return {
    originalSlug: book.slug,
    slug: book.slug,
    titleId: book.title.id,
    titleEn: book.title.en,
    eyebrowId: book.eyebrow.id,
    eyebrowEn: book.eyebrow.en,
    leadId: book.lead.id,
    leadEn: book.lead.en,
    quoteId: book.quote.id,
    quoteEn: book.quote.en,
    summaryId: book.summary.id.join("\n\n"),
    summaryEn: book.summary.en.join("\n\n"),
    penulis: book.details.penulis,
    bahasaId: book.details.bahasa.id,
    bahasaEn: book.details.bahasa.en,
    format: book.details.format,
    ukuran: book.details.ukuran,
    babId: book.details.bab.id,
    babEn: book.details.bab.en,
    hargaId: book.details.harga.id,
    hargaEn: book.details.harga.en,
    coverSrc: book.cover.src,
    coverWidth: book.cover.width,
    coverHeight: book.cover.height,
    coverAlt: book.cover.alt,
    pdf: book.pdf,
    tocNoteId: book.tocNote.id,
    tocNoteEn: book.tocNote.en,
    authorBioId: book.author.bio.id,
    authorBioEn: book.author.bio.en,
    audiences: book.audiences.map((a) => ({
      titleId: a.title.id,
      titleEn: a.title.en,
      descId: a.desc.id,
      descEn: a.desc.en,
    })),
    toc: book.toc.map((t) => ({
      partId: t.part.id,
      partEn: t.part.en,
      chaptersId: t.chapters.id.join("\n"),
      chaptersEn: t.chapters.en.join("\n"),
    })),
  };
}

function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function splitLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

export function BooksManager({ initialBooks }: { initialBooks: Book[] }) {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [editing, setEditing] = useState<BookForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  async function refreshList() {
    const res = await fetch("/api/admin/books");
    if (res.ok) {
      const data = (await res.json()) as { books: Book[] };
      setBooks(data.books);
    }
  }

  async function handleUpload(
    file: File | undefined,
    kind: "book-cover" | "book-pdf"
  ) {
    if (!file || !editing) return;
    if (kind === "book-cover") setUploadingCover(true);
    else setUploadingPdf(true);
    setFeedback(null);

    const form = new FormData();
    form.append("file", file);
    form.append("kind", kind);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as {
        url?: string;
        sizeLabel?: string;
        width?: number;
        height?: number;
        error?: string;
      };
      if (!res.ok || !data.url) {
        setFeedback({ type: "err", msg: data.error || "Upload gagal." });
        return;
      }

      if (kind === "book-cover") {
        setEditing((prev) =>
          prev
            ? {
                ...prev,
                coverSrc: data.url!,
                coverWidth: data.width || prev.coverWidth,
                coverHeight: data.height || prev.coverHeight,
                coverAlt: prev.coverAlt || `Cover buku ${prev.titleId}`,
              }
            : null
        );
        setFeedback({ type: "ok", msg: "Cover buku berhasil diupload." });
      } else {
        setEditing((prev) =>
          prev
            ? {
                ...prev,
                pdf: data.url!,
                ukuran: data.sizeLabel || prev.ukuran,
              }
            : null
        );
        setFeedback({ type: "ok", msg: `File PDF berhasil diupload (${data.sizeLabel}).` });
      }
    } catch {
      setFeedback({ type: "err", msg: "Gagal mengupload file." });
    } finally {
      if (kind === "book-cover") setUploadingCover(false);
      else setUploadingPdf(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);

    const summaryIdList = splitParagraphs(editing.summaryId);
    const summaryEnList = splitParagraphs(editing.summaryEn);

    const payload: Book = {
      slug: editing.slug || slugify(editing.titleId),
      title: { id: editing.titleId, en: editing.titleEn || editing.titleId },
      eyebrow: { id: editing.eyebrowId, en: editing.eyebrowEn || editing.eyebrowId },
      lead: { id: editing.leadId, en: editing.leadEn || editing.leadId },
      quote: { id: editing.quoteId, en: editing.quoteEn || editing.quoteId },
      summary: {
        id: summaryIdList.length ? summaryIdList : [editing.leadId || editing.titleId],
        en: summaryEnList.length
          ? summaryEnList
          : summaryIdList.length
            ? summaryIdList
            : [editing.leadEn || editing.leadId || editing.titleId],
      },
      audiences: editing.audiences
        .filter((a) => a.titleId.trim())
        .map((a) => ({
          title: { id: a.titleId, en: a.titleEn || a.titleId },
          desc: { id: a.descId, en: a.descEn || a.descId },
        })),
      toc: editing.toc
        .filter((part) => part.partId.trim())
        .map((part) => {
          const chId = splitLines(part.chaptersId);
          const chEn = splitLines(part.chaptersEn);
          return {
            part: { id: part.partId, en: part.partEn || part.partId },
            chapters: { id: chId, en: chEn.length ? chEn : chId },
          };
        }),
      tocNote: { id: editing.tocNoteId, en: editing.tocNoteEn || editing.tocNoteId },
      author: {
        name: editing.penulis || "Alindra Setya Ardana",
        bio: { id: editing.authorBioId, en: editing.authorBioEn || editing.authorBioId },
      },
      details: {
        penulis: editing.penulis || "Alindra Setya Ardana",
        bahasa: { id: editing.bahasaId, en: editing.bahasaEn || editing.bahasaId },
        format: editing.format || "PDF (Ebook)",
        ukuran: editing.ukuran || "± 1 MB",
        bab: { id: editing.babId || "-", en: editing.babEn || editing.babId || "-" },
        harga: { id: editing.hargaId || "Gratis", en: editing.hargaEn || editing.hargaId || "Free" },
      },
      cover: {
        src: editing.coverSrc,
        width: Number(editing.coverWidth) || 800,
        height: Number(editing.coverHeight) || 1130,
        alt: editing.coverAlt || `Cover buku ${editing.titleId}`,
      },
      pdf: editing.pdf,
    };

    try {
      const url = editing.originalSlug
        ? `/api/admin/books/${editing.originalSlug}`
        : "/api/admin/books";
      const method = editing.originalSlug ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { book?: Book; error?: string };
      if (!res.ok || !data.book) {
        setFeedback({ type: "err", msg: data.error || "Gagal menyimpan buku." });
        setSaving(false);
        return;
      }
      await refreshList();
      setEditing(bookToForm(data.book));
      setFeedback({ type: "ok", msg: `Buku "${data.book.title.id}" tersimpan.` });
    } catch {
      setFeedback({ type: "err", msg: "Terjadi kesalahan jaringan." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string, title: string) {
    if (!window.confirm(`Hapus buku "${title}"?`)) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/books/${slug}`, { method: "DELETE" });
    if (res.ok) {
      await refreshList();
      if (editing?.originalSlug === slug) setEditing(null);
      setFeedback({ type: "ok", msg: "Buku dihapus." });
    } else {
      setFeedback({ type: "err", msg: "Gagal menghapus buku." });
    }
  }

  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">
              {editing.originalSlug ? "Edit Buku" : "Tambah Buku Baru"}
            </h2>
            <p className="font-mono text-xs text-text-faint">
              {editing.slug ? `/buku/${editing.slug}` : "Slug otomatis dari judul"}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {editing.originalSlug ? (
              <Link
                href={`/buku/${editing.originalSlug}`}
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

        <form onSubmit={handleSave} className="space-y-6">
          {/* Upload Cover & PDF */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-5 md:grid-cols-2">
            <div className="space-y-3">
              <label className="block font-mono text-xs text-text-dim">Cover Buku</label>
              <div className="flex items-center gap-4">
                {editing.coverSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={editing.coverSrc}
                    alt={editing.coverAlt || "Preview cover"}
                    className="h-24 w-16 rounded border border-border-strong object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-16 items-center justify-center rounded border border-dashed border-border-strong font-mono text-[10px] text-text-faint">
                    No cover
                  </div>
                )}
                <div className="flex-1 space-y-2">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      handleUpload(e.target.files?.[0], "book-cover");
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingCover}
                    onClick={() => coverInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface-2 px-3 py-1.5 font-mono text-xs text-text hover:border-accent/60"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-signal" />
                    <span>{uploadingCover ? "Mengupload..." : "Upload Cover"}</span>
                  </button>
                  <input
                    type="text"
                    required
                    value={editing.coverSrc}
                    onChange={(e) => setEditing({ ...editing, coverSrc: e.target.value })}
                    placeholder="/api/media/books/cover.jpg"
                    className="w-full rounded border border-border bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] text-text-dim focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block font-mono text-xs text-text-dim">File PDF Ebook</label>
              <input
                ref={pdfInputRef}
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  handleUpload(e.target.files?.[0], "book-pdf");
                  e.target.value = "";
                }}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingPdf}
                onClick={() => pdfInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface-2 px-3 py-1.5 font-mono text-xs text-text hover:border-accent/60"
              >
                <FileUp className="h-3.5 w-3.5 text-signal" />
                <span>{uploadingPdf ? "Mengupload PDF..." : "Upload PDF"}</span>
              </button>
              <input
                type="text"
                required
                value={editing.pdf}
                onChange={(e) => setEditing({ ...editing, pdf: e.target.value })}
                placeholder="/api/media/books/ebook.pdf"
                className="w-full rounded border border-border bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] text-text-dim focus:border-accent focus:outline-none"
              />
              <p className="font-mono text-[11px] text-text-faint">
                Ukuran terdeteksi: {editing.ukuran}
              </p>
            </div>
          </div>

          {/* Titles & Slug */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Judul (ID) *</label>
              <input
                type="text"
                required
                value={editing.titleId}
                onChange={(e) => {
                  const titleId = e.target.value;
                  setEditing((prev) =>
                    prev
                      ? {
                          ...prev,
                          titleId,
                          slug: prev.originalSlug ? prev.slug : slugify(titleId),
                        }
                      : null
                  );
                }}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Title (EN, opsional)
              </label>
              <input
                type="text"
                value={editing.titleEn}
                onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Slug URL *</label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Lead / Intro (ID)</label>
              <textarea
                rows={3}
                required
                value={editing.leadId}
                onChange={(e) => setEditing({ ...editing, leadId: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Lead / Intro (EN, opsional)
              </label>
              <textarea
                rows={3}
                value={editing.leadEn}
                onChange={(e) => setEditing({ ...editing, leadEn: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Kutipan / Quote (ID)</label>
              <input
                type="text"
                value={editing.quoteId}
                onChange={(e) => setEditing({ ...editing, quoteId: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Quote (EN, opsional)
              </label>
              <input
                type="text"
                value={editing.quoteEn}
                onChange={(e) => setEditing({ ...editing, quoteEn: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Penulis</label>
              <input
                type="text"
                value={editing.penulis}
                onChange={(e) => setEditing({ ...editing, penulis: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Bahasa</label>
              <input
                type="text"
                value={editing.bahasaId}
                onChange={(e) => setEditing({ ...editing, bahasaId: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Jumlah Bab</label>
              <input
                type="text"
                value={editing.babId}
                onChange={(e) => setEditing({ ...editing, babId: e.target.value })}
                placeholder="10 bab, 3 bagian"
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">Harga</label>
              <input
                type="text"
                value={editing.hargaId}
                onChange={(e) => setEditing({ ...editing, hargaId: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Ringkasan (ID — pisahkan paragraf dengan baris kosong)
              </label>
              <textarea
                rows={5}
                value={editing.summaryId}
                onChange={(e) => setEditing({ ...editing, summaryId: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-text-dim">
                Summary (EN, opsional)
              </label>
              <textarea
                rows={5}
                value={editing.summaryEn}
                onChange={(e) => setEditing({ ...editing, summaryEn: e.target.value })}
                className="w-full rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          {/* Daftar Isi (Table of Contents) */}
          <div className="space-y-3 rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-signal">
                Daftar Isi
              </span>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    toc: [
                      ...editing.toc,
                      {
                        partId: `Bagian ${editing.toc.length + 1}`,
                        partEn: `Part ${editing.toc.length + 1}`,
                        chaptersId: "",
                        chaptersEn: "",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded border border-border-strong px-2.5 py-1 font-mono text-xs text-text-dim hover:text-text"
              >
                <Plus className="h-3 w-3" />
                <span>Tambah Bagian</span>
              </button>
            </div>
            {editing.toc.map((section, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-border bg-surface-2/60 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={section.partId}
                    onChange={(e) => {
                      const next = [...editing.toc];
                      next[idx] = { ...section, partId: e.target.value };
                      setEditing({ ...editing, toc: next });
                    }}
                    placeholder="Judul Bagian (ID)"
                    className="flex-1 rounded border border-border-strong bg-surface px-2.5 py-1.5 text-xs text-text focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        toc: editing.toc.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded p-1.5 text-text-faint hover:text-red-400"
                    title="Hapus bagian"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={section.chaptersId}
                  onChange={(e) => {
                    const next = [...editing.toc];
                    next[idx] = { ...section, chaptersId: e.target.value };
                    setEditing({ ...editing, toc: next });
                  }}
                  placeholder="Daftar bab (1 bab per baris)"
                  className="w-full rounded border border-border-strong bg-surface px-2.5 py-1.5 text-xs text-text focus:border-accent focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-[#f5f7fa] transition-opacity hover:opacity-95 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Menyimpan..." : "Simpan Buku"}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-text-dim">{books.length} buku terdaftar</p>
        <button
          type="button"
          onClick={() => {
            setFeedback(null);
            setEditing(makeEmptyBook());
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-[#f5f7fa]"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Buku Baru</span>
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
        {books.map((book) => (
          <div
            key={book.slug}
            className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.cover.src}
                alt={book.cover.alt}
                className="h-16 w-12 shrink-0 rounded border border-border-strong object-cover"
              />
              <div>
                <p className="font-display text-base font-medium text-text">{book.title.id}</p>
                <p className="font-mono text-[11px] text-text-faint">
                  /buku/{book.slug} · {book.details.ukuran}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/buku/${book.slug}`}
                target="_blank"
                className="rounded-lg border border-border-strong p-2 text-text-dim hover:text-text"
                title="Buka halaman"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setFeedback(null);
                  setEditing(bookToForm(book));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-1.5 font-mono text-xs text-text-dim hover:border-accent/60 hover:text-text"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(book.slug, book.title.id)}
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
