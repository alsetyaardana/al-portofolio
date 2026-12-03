import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { getUploadsDir, sanitizeSlug } from "@/lib/storage";

const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
const PDF_EXTS = new Set([".pdf"]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_PDF_BYTES = 50 * 1024 * 1024;

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `± ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readImageDimensions(
  buf: Buffer,
  ext: string
): { width?: number; height?: number } {
  try {
    if (ext === ".png" && buf.length >= 24 && buf.toString("ascii", 1, 4) === "PNG") {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if (ext === ".gif" && buf.length >= 10 && buf.toString("ascii", 0, 3) === "GIF") {
      return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    }
    if ((ext === ".jpg" || ext === ".jpeg") && buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) {
          i += 1;
          continue;
        }
        const marker = buf[i + 1];
        if (marker >= 0xc0 && marker <= 0xc3) {
          return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
        }
        const segLen = buf.readUInt16BE(i + 2);
        if (segLen < 2) break;
        i += 2 + segLen;
      }
    }
  } catch {
    // Ignore malformed header; caller uses sensible defaults
  }
  return {};
}

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Form upload tidak valid." }, { status: 400 });
  }

  const file = formData.get("file");
  const kind = String(formData.get("kind") ?? "blog");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });
  }

  const ext = path.extname(file.name).toLowerCase();
  const isPdf = kind === "book-pdf";
  const folder: "blog" | "books" = kind === "blog" ? "blog" : "books";

  if (isPdf) {
    if (!PDF_EXTS.has(ext)) {
      return NextResponse.json({ error: "File buku harus berformat .pdf." }, { status: 400 });
    }
    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json({ error: "Ukuran PDF maksimal 50 MB." }, { status: 400 });
    }
  } else {
    if (!IMAGE_EXTS.has(ext)) {
      return NextResponse.json(
        { error: "Gambar harus berformat .png, .jpg, .jpeg, .webp, atau .gif." },
        { status: 400 }
      );
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "Ukuran gambar maksimal 10 MB." }, { status: 400 });
    }
  }

  const baseName = sanitizeSlug(path.basename(file.name, ext)) || "asset";
  const filename = `${Date.now()}-${baseName}${ext}`;
  const targetDir = getUploadsDir(folder);
  fs.mkdirSync(targetDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(/*turbopackIgnore: true*/ targetDir, filename), buffer);

  const dims = isPdf ? {} : readImageDimensions(buffer, ext);

  return NextResponse.json({
    url: `/api/media/${folder}/${filename}`,
    filename,
    sizeBytes: file.size,
    sizeLabel: formatSize(file.size),
    width: dims.width,
    height: dims.height,
  });
}
