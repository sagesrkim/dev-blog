import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { getAllPosts, getPost } from "@/lib/posts";

const mdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      [rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark" } }],
    ] as [typeof rehypePrettyCode, Record<string, unknown>][],
  },
};

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post ? post.title : "글을 찾을 수 없음" };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <div className="mb-8">
        <div className="flex items-baseline gap-3">
          <time className="text-sm text-neutral-400">{post.date}</time>
          <Link
            href={`/category/${encodeURIComponent(post.category)}`}
            className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700"
          >
            {post.category}
          </Link>
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tag/${encodeURIComponent(tag)}`}
                className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="prose">
        <MDXRemote source={post.content} options={mdxOptions} />
      </div>
      <div className="mt-12 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">
          ← 목록으로
        </Link>
      </div>
    </article>
  );
}
