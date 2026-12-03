import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

const title = "Blog";
const description =
  "Kumpulan catatan teknis, produktivitas, AI, automation, dan tulisan personal Alindra Setya Ardana.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `${title} | Alindra Setya Ardana`, description, url: "/blog" },
  twitter: { card: "summary_large_image", title: `${title} | Alindra Setya Ardana`, description },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return <BlogListClient posts={posts} />;
}
