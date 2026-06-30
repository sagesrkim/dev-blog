import Link from "next/link";
import { getTagCounts, getPostsByTag } from "@/lib/posts";
import PostList from "@/components/PostList";

export function generateStaticParams() {
  return getTagCounts().map((t) => ({ name: t.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return { title: `태그: #${decodeURIComponent(name)}` };
}

export default async function TagPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const tag = decodeURIComponent(name);
  const posts = getPostsByTag(tag);
  return (
    <div>
      <p className="text-sm text-neutral-400">태그</p>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">#{tag}</h1>
      <PostList posts={posts} />
      <div className="mt-12 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">← 전체 글</Link>
      </div>
    </div>
  );
}
