import Link from "next/link";
import { getCategoryCounts, getTagCounts } from "@/lib/posts";

export default function TaxonomyOverview() {
  const categories = getCategoryCounts();
  const tags = getTagCounts();
  if (categories.length === 0) return null;

  return (
    <div className="mb-10 space-y-3 border-b border-neutral-200 pb-6 text-sm dark:border-neutral-800">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-neutral-400">카테고리</span>
        {categories.map((c) => (
          <Link
            key={c.name}
            href={`/category/${encodeURIComponent(c.name)}`}
            className="rounded bg-neutral-100 px-2 py-0.5 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
          >
            {c.name} <span className="text-neutral-400">{c.count}</span>
          </Link>
        ))}
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-neutral-400">태그</span>
          {tags.map((t) => (
            <Link
              key={t.name}
              href={`/tag/${encodeURIComponent(t.name)}`}
              className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              #{t.name} <span className="text-neutral-400">{t.count}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
