import { HubHomeClient } from "@/components/HubHomeClient";
import { getAllPosts, getLatestPosts } from "@/lib/blog";

export default function Home() {
  const totalPosts = getAllPosts().length;
  const latestPosts = getLatestPosts(3);

  return <HubHomeClient latestPosts={latestPosts} totalPosts={totalPosts} />;
}
