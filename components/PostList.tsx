import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-neutral-500">아직 글이 없습니다.</p>;
  }
  return (
    <ul className="space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <div className="flex items-baseline gap-3">
            <time className="shrink-0 text-sm text-neutral-400">{post.date}</time>
            <Link
              href={`/category/${encodeURIComponent(post.category)}`}
              className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700"
            >
              {post.category}
            </Link>
          </div>
          <h2 className="mt-1 text-lg font-semibold">
            <Link href={`/posts/${post.slug}`} className="hover:underline">
              {post.title}
            </Link>
          </h2>
          {post.summary && (
            <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{post.summary}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
