import { getAllPosts } from "@/lib/posts";
import SearchClient, { type SearchItem } from "@/components/SearchClient";

export const metadata = { title: "검색" };

export default function SearchPage() {
  const index: SearchItem[] = getAllPosts().map((p) => {
    const { content, ...meta } = p;
    return {
      ...meta,
      haystack: [meta.title, meta.category, meta.tags.join(" "), meta.summary, content]
        .join(" ")
        .toLowerCase(),
    };
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">검색</h1>
      <SearchClient index={index} />
    </div>
  );
}
