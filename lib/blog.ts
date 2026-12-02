import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugifyHeading } from "./slug";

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
  readingTime: number;
};

export type Post = PostMeta & {
  content: string;
  headings: TocHeading[];
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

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

function readPostFile(filename: string): Post | null {
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);

  if (data.draft === true) return null;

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
    slug,
    title: String(data.title ?? slug),
    date: dateStr,
    description: String(data.description ?? ""),
    categories: normalizeStringArray(data.categories),
    tags: normalizeStringArray(data.tags),
    lang,
    authorship,
    readingTime: estimateReadingTime(content, lang),
    content,
    headings: extractHeadings(content),
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const posts: PostMeta[] = [];
  for (const file of files) {
    const parsed = readPostFile(file);
    if (!parsed) continue;
    const { content: _content, headings: _headings, ...meta } = parsed;
    void _content;
    void _headings;
    posts.push(meta);
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getLatestPosts(count = 3): PostMeta[] {
  return getAllPosts().slice(0, count);
}

export function getPostBySlug(slug: string): Post | null {
  if (!fs.existsSync(POSTS_DIR)) return null;
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  for (const file of files) {
    const parsed = readPostFile(file);
    if (parsed && parsed.slug === slug) {
      return parsed;
    }
  }
  return null;
}
