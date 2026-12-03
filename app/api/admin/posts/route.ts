import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/api-auth";
import { getAllPosts, savePost, type PostWriteInput } from "@/lib/blog";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  return NextResponse.json({ posts: getAllPosts(true) });
}

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = (await req.json()) as PostWriteInput;
    if (!body.title?.trim() || !body.content?.trim()) {
      return NextResponse.json(
        { error: "Judul dan isi artikel wajib diisi." },
        { status: 400 }
      );
    }
    const saved = savePost(body);
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${saved.slug}`);
    return NextResponse.json({ post: saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyimpan artikel.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
