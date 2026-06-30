import { notFound } from "next/navigation";
import Editor from "@/components/Editor";
import { getAllPosts, getPost } from "@/lib/posts";

// dev 전용 페이지. production 빌드에서는 404 → 배포본에 에디터 미노출.
export const dynamic = "force-static";

export default async function WritePage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();

  const { slug } = await searchParams;
  const initial = slug ? getPost(slug) : null;
  const posts = getAllPosts().map(({ content, ...meta }) => meta);

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">
        {initial ? "글 수정" : "새 글"}
      </h1>
      <Editor initial={initial} posts={posts} />
    </div>
  );
}
