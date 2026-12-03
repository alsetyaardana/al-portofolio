import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/api-auth";
import { deletePost, getPostBySlug, savePost, type PostWriteInput } from "@/lib/blog";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { slug } = await params;
  const post = getPostBySlug(slug, true);
  if (!post) {
    return NextResponse.json({ error: "Artikel tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { slug } = await params;
  try {
    const body = (await req.json()) as PostWriteInput;
    if (!body.title?.trim() || !body.content?.trim()) {
      return NextResponse.json(
        { error: "Judul dan isi artikel wajib diisi." },
        { status: 400 }
      );
    }
    const saved = savePost(body, slug);
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/blog/${saved.slug}`);
    return NextResponse.json({ post: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memperbarui artikel.";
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
  const deleted = deletePost(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Artikel tidak ditemukan." }, { status: 404 });
  }
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return NextResponse.json({ ok: true });
}
