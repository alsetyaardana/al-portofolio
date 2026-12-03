import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBookBySlug } from "@/lib/books";
import { BookDetailClient } from "./BookDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};
  const title = `${book.title.id} — Buku Gratis Alindra Setya Ardana`;
  const description = (book.summary.id[0] || book.lead.id).slice(0, 155);
  return {
    title,
    description,
    alternates: { canonical: `/buku/${book.slug}` },
    openGraph: {
      title,
      description,
      type: "book",
      url: `/buku/${book.slug}`,
      images: [book.cover.src],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [book.cover.src],
    },
  };
}

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title.id,
    url: `https://www.alindra.my.id/buku/${book.slug}/`,
    image: `https://www.alindra.my.id${book.cover.src}`,
    inLanguage: "id",
    bookFormat: "https://schema.org/EBook",
    isAccessibleForFree: true,
    description: book.summary.id[0] || book.lead.id,
    author: {
      "@type": "Person",
      name: book.author.name,
      url: "https://www.alindra.my.id/",
      jobTitle: "Presales Engineer",
    },
    publisher: { "@type": "Person", name: book.author.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BookDetailClient book={book} />
    </>
  );
}
