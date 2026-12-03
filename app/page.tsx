import { HubHomeClient } from "@/components/HubHomeClient";
import { getAllPosts, getLatestPosts } from "@/lib/blog";
import { getAllBooks } from "@/lib/books";

export const dynamic = "force-dynamic";

export default function Home() {
  const totalPosts = getAllPosts().length;
  const latestPosts = getLatestPosts(3);
  const allBooks = getAllBooks();

  return (
    <HubHomeClient
      latestPosts={latestPosts}
      totalPosts={totalPosts}
      featuredBook={allBooks[0] ?? null}
    />
  );
}
