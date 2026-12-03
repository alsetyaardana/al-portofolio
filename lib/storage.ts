import fs from "node:fs";
import path from "node:path";

const DEFAULT_DATA_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "data");

export function getDataDir(): string {
  const custom = process.env.DATA_DIR;
  return custom ? path.resolve(/*turbopackIgnore: true*/ custom) : DEFAULT_DATA_DIR;
}

export function getPostsDir(): string {
  return path.join(/*turbopackIgnore: true*/ getDataDir(), "posts");
}

export function getBooksFile(): string {
  return path.join(/*turbopackIgnore: true*/ getDataDir(), "books.json");
}

export function getUploadsDir(folder: "blog" | "books"): string {
  return path.join(/*turbopackIgnore: true*/ getDataDir(), "uploads", folder);
}

export function ensurePostsSeeded(): string {
  const dataDir = getDataDir();
  const postsDir = getPostsDir();
  const marker = path.join(/*turbopackIgnore: true*/ dataDir, ".posts-seeded");

  if (!fs.existsSync(postsDir)) {
    fs.mkdirSync(postsDir, { recursive: true });
  }

  if (!fs.existsSync(marker)) {
    const existing = fs
      .readdirSync(postsDir)
      .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
    if (existing.length === 0) {
      const seedDir = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "posts");
      if (fs.existsSync(seedDir)) {
        for (const file of fs.readdirSync(seedDir)) {
          if (file.endsWith(".md") || file.endsWith(".mdx")) {
            fs.copyFileSync(
              path.join(/*turbopackIgnore: true*/ seedDir, file),
              path.join(/*turbopackIgnore: true*/ postsDir, file)
            );
          }
        }
      }
    }
    fs.writeFileSync(marker, new Date().toISOString(), "utf-8");
  }
  return postsDir;
}

export function sanitizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isSafeFilename(name: string): boolean {
  return /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name) && !name.includes("..");
}
