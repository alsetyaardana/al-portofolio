import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { Book } from "@/content/data";
import { requireAdmin } from "@/lib/api-auth";
import { deleteBook, saveBook } from "@/lib/books";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { slug } = await params;
  try {
    const body = (await req.json()) as Book;
    if (!body.title?.id?.trim() || !body.pdf?.trim() || !body.cover?.src?.trim()) {
      return NextResponse.json(
        { error: "Judul, cover, dan file PDF buku wajib diisi." },
        { status: 400 }
      );
    }
    const saved = saveBook(body, slug);
    revalidatePath("/");
    revalidatePath("/buku");
    revalidatePath(`/buku/${slug}`);
    revalidatePath(`/buku/${saved.slug}`);
    return NextResponse.json({ book: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memperbarui buku.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { slug } = await params;
  const deleted = deleteBook(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Buku tidak ditemukan." }, { status: 404 });
  }
  revalidatePath("/");
  revalidatePath("/buku");
  revalidatePath(`/buku/${slug}`);
  return NextResponse.json({ ok: true });
}
