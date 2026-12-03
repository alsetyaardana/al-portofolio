import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { Book } from "@/content/data";
import { requireAdmin } from "@/lib/api-auth";
import { getAllBooks, saveBook } from "@/lib/books";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  return NextResponse.json({ books: getAllBooks() });
}

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = (await req.json()) as Book;
    if (!body.title?.id?.trim() || !body.pdf?.trim() || !body.cover?.src?.trim()) {
      return NextResponse.json(
        { error: "Judul, cover, dan file PDF buku wajib diisi." },
        { status: 400 }
      );
    }
    const saved = saveBook(body);
    revalidatePath("/");
    revalidatePath("/buku");
    revalidatePath(`/buku/${saved.slug}`);
    return NextResponse.json({ book: saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyimpan buku.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
