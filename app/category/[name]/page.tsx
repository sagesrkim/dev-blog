import Link from "next/link";
import { getCategoryCounts, getPostsByCategory } from "@/lib/posts";
import PostList from "@/components/PostList";

export function generateStaticParams() {
  return getCategoryCounts().map((c) => ({ name: c.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return { title: `카테고리: ${decodeURIComponent(name)}` };
}

export default async function CategoryPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const category = decodeURIComponent(name);
  const posts = getPostsByCategory(category);
  return (
    <div>
      <p className="text-sm text-neutral-400">카테고리</p>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">{category}</h1>
      <PostList posts={posts} />
      <div className="mt-12 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">← 전체 글</Link>
      </div>
    </div>
  );
}
