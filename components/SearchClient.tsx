"use client";

import { useMemo, useState } from "react";
import PostList from "@/components/PostList";
import type { PostMeta } from "@/lib/posts";

export type SearchItem = PostMeta & { haystack: string };

export default function SearchClient({ index }: { index: SearchItem[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    return index.filter((item) => terms.every((t) => item.haystack.includes(t)));
  }, [query, index]);

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="제목·태그·본문 검색"
        autoFocus
        className="mb-8 w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-neutral-500 dark:border-neutral-700 dark:focus:border-neutral-400"
      />
      {query.trim() === "" ? (
        <p className="text-sm text-neutral-400">검색어를 입력하세요.</p>
      ) : results.length === 0 ? (
        <p className="text-sm text-neutral-500">결과 없음</p>
      ) : (
        <>
          <p className="mb-6 text-sm text-neutral-400">{results.length}개 결과</p>
          <PostList posts={results} />
        </>
      )}
    </div>
  );
}
