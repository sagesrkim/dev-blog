import { getAllPosts } from "@/lib/posts";
import PostList from "@/components/PostList";
import TaxonomyOverview from "@/components/TaxonomyOverview";

export default function Home() {
  const posts = getAllPosts();
  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">글</h1>
      <TaxonomyOverview />
      <PostList posts={posts} />
    </div>
  );
}
