import fs from "node:fs";
import path from "node:path";
import { books as defaultBooks, type Book } from "@/content/data";
import { getBooksFile, sanitizeSlug } from "./storage";

function ensureBooksSeeded(): string {
  const booksFile = getBooksFile();
  if (!fs.existsSync(booksFile)) {
    fs.mkdirSync(path.dirname(booksFile), { recursive: true });
    fs.writeFileSync(booksFile, JSON.stringify(defaultBooks, null, 2), "utf-8");
  }
  return booksFile;
}

export function getAllBooks(): Book[] {
  const file = ensureBooksSeeded();
  try {
    const raw = fs.readFileSync(file, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Book[]) : defaultBooks;
  } catch {
    return defaultBooks;
  }
}

export function getBookBySlug(slug: string): Book | null {
  return getAllBooks().find((b) => b.slug === slug) ?? null;
}

export function saveBook(input: Book, originalSlug?: string): Book {
  const file = ensureBooksSeeded();
  const list = getAllBooks();
  const safeSlug = sanitizeSlug(input.slug || input.title.id);
  if (!safeSlug) {
    throw new Error("Slug buku tidak valid.");
  }

  const normalized: Book = { ...input, slug: safeSlug };
  const duplicate = list.find((b) => b.slug === safeSlug);
  if (duplicate && originalSlug !== safeSlug) {
    throw new Error(`Slug buku "${safeSlug}" sudah digunakan.`);
  }

  let updated: Book[];
  if (originalSlug) {
    const idx = list.findIndex((b) => b.slug === originalSlug);
    if (idx >= 0) {
      updated = [...list];
      updated[idx] = normalized;
    } else {
      updated = [normalized, ...list];
    }
  } else {
    updated = [normalized, ...list];
  }

  fs.writeFileSync(file, JSON.stringify(updated, null, 2), "utf-8");
  return normalized;
}

export function deleteBook(slug: string): boolean {
  const file = ensureBooksSeeded();
  const list = getAllBooks();
  const next = list.filter((b) => b.slug !== slug);
  if (next.length === list.length) return false;
  fs.writeFileSync(file, JSON.stringify(next, null, 2), "utf-8");
  return true;
}
