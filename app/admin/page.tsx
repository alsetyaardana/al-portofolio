import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { getAdminSession } from "@/lib/auth";
import { getAllPosts } from "@/lib/blog";
import { getAllBooks } from "@/lib/books";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content Studio",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    return <AdminLoginClient />;
  }

  const posts = getAllPosts(true);
  const books = getAllBooks();

  return (
    <AdminDashboardClient
      username={session.username}
      initialPosts={posts}
      initialBooks={books}
    />
  );
}
