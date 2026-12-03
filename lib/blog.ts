import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugifyHeading } from "./slug";
import { ensurePostsSeeded, sanitizeSlug } from "./storage";

export type PostAuthorship = "ai-assisted" | "original";
export type PostLang = "id" | "en" | "zh";

export type TocHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  categories: string[];
  tags: string[];
  lang: PostLang;
  authorship: PostAuthorship;
  draft: boolean;
  readingTime: number;
};

export type Post = PostMeta & {
  content: string;
  headings: TocHeading[];
};

export type PostWriteInput = {
  slug: string;
  title: string;
  date: string;
  description: string;
  categories: string[];
  tags: string[];
  lang: PostLang;
  authorship: PostAuthorship;
  draft: boolean;
  content: string;
};

function estimateReadingTime(markdown: string, lang: PostLang): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`_-]/g, " ");

  if (lang === "zh") {
    const cjkCount = (plain.match(/[\p{Script=Han}]/gu) || []).length;
    const latinWords = plain
      .replace(/[\p{Script=Han}]/gu, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(1, Math.ceil(cjkCount / 350 + latinWords / 200));
  }

  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const used = new Map<string, number>();
  let inFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/\*\*/g, "").replace(/`/g, "").trim();
    const baseId = slugifyHeading(rawText);
    const count = used.get(baseId) ?? 0;
    used.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;

    headings.push({ id, text: rawText, level });
  }

  return headings;
}

function normalizeLang(value: unknown): PostLang {
  if (value === "en" || value === "zh" || value === "id") return value;
  return "id";
}

function normalizeAuthorship(value: unknown): PostAuthorship {
  return value === "original" ? "original" : "ai-assisted";
}

function normalizeStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function readPostFile(postsDir: string, filename: string): { post: Post; filename: string } {
  const fullPath = path.join(postsDir, filename);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);

  const slug =
    typeof data.slug === "string" && data.slug.trim()
      ? data.slug.trim()
      : filename.replace(/\.mdx?$/, "");
  const lang = normalizeLang(data.lang);
  const authorship = normalizeAuthorship(data.authorship);
  const dateStr =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? "").slice(0, 10);

  return {
    filename,
    post: {
      slug,
      title: String(data.title ?? slug),
      date: dateStr,
      description: String(data.description ?? ""),
      categories: normalizeStringArray(data.categories),
      tags: normalizeStringArray(data.tags),
      lang,
      authorship,
      draft: data.draft === true,
      readingTime: estimateReadingTime(content, lang),
      content,
      headings: extractHeadings(content),
    },
  };
}

function listAllPostEntries(): { post: Post; filename: string }[] {
  const postsDir = ensurePostsSeeded();
  if (!fs.existsSync(postsDir)) return [];
  const files = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  return files
    .map((file) => readPostFile(postsDir, file))
    .sort((a, b) => (a.post.date < b.post.date ? 1 : a.post.date > b.post.date ? -1 : 0));
}

export function getAllPosts(includeDrafts = false): PostMeta[] {
  const posts: PostMeta[] = [];
  for (const { post } of listAllPostEntries()) {
    if (!includeDrafts && post.draft) continue;
    const { content: _content, headings: _headings, ...meta } = post;
    void _content;
    void _headings;
    posts.push(meta);
  }
  return posts;
}

export function getLatestPosts(count = 3): PostMeta[] {
  return getAllPosts(false).slice(0, count);
}

export function getPostBySlug(slug: string, includeDrafts = false): Post | null {
  for (const { post } of listAllPostEntries()) {
    if (post.slug === slug) {
      if (!includeDrafts && post.draft) return null;
      return post;
    }
  }
  return null;
}

export function savePost(input: PostWriteInput, originalSlug?: string): Post {
  const postsDir = ensurePostsSeeded();
  const safeSlug = sanitizeSlug(input.slug || input.title);
  if (!safeSlug) {
    throw new Error("Slug tidak valid.");
  }

  const entries = listAllPostEntries();

  // Prevent slug collision when creating or renaming
  const existingTarget = entries.find((e) => e.post.slug === safeSlug);
  if (existingTarget && originalSlug !== safeSlug) {
    throw new Error(`Slug "${safeSlug}" sudah digunakan.`);
  }

  // If renaming an existing post, remove the old file
  if (originalSlug && originalSlug !== safeSlug) {
    const oldEntry = entries.find((e) => e.post.slug === originalSlug);
    if (oldEntry) {
      const oldPath = path.join(postsDir, oldEntry.filename);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
  }

  const targetFilename =
    existingTarget && originalSlug === safeSlug ? existingTarget.filename : `${safeSlug}.md`;
  const targetPath = path.join(postsDir, targetFilename);

  const frontmatter = [
    "---",
    `title: ${JSON.stringify(input.title.trim())}`,
    `slug: ${JSON.stringify(safeSlug)}`,
    `date: ${JSON.stringify(input.date || new Date().toISOString().slice(0, 10))}`,
    `description: ${JSON.stringify(input.description.trim())}`,
    `categories: ${JSON.stringify(input.categories)}`,
    `tags: ${JSON.stringify(input.tags)}`,
    `lang: ${JSON.stringify(normalizeLang(input.lang))}`,
    `authorship: ${JSON.stringify(normalizeAuthorship(input.authorship))}`,
    `draft: ${input.draft ? "true" : "false"}`,
    "---",
    "",
  ].join("\n");

  const body = `${input.content.replace(/\r\n/g, "\n").trim()}\n`;
  fs.writeFileSync(targetPath, frontmatter + body, "utf-8");

  return readPostFile(postsDir, targetFilename).post;
}

export function deletePost(slug: string): boolean {
  const postsDir = ensurePostsSeeded();
  const entry = listAllPostEntries().find((e) => e.post.slug === slug);
  if (!entry) return false;
  const fullPath = path.join(postsDir, entry.filename);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
    return true;
  }
  return false;
}
