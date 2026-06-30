"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Post, PostMeta } from "@/lib/posts";

const blank = { slug: "", title: "", date: "", category: "", tags: "", summary: "", content: "" };

export default function Editor({ initial, posts }: { initial: Post | null; posts: PostMeta[] }) {
  const router = useRouter();
  const [form, setForm] = useState(
    initial
      ? { ...initial, tags: initial.tags.join(", ") }
      : blank
  );
  const [msg, setMsg] = useState("");

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function save() {
    setMsg("저장 중…");
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(`오류: ${data.error ?? res.status}`);
      return;
    }
    setMsg(`저장됨: content/${data.slug}.mdx`);
    router.refresh();
  }

  const input = "w-full rounded border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-neutral-500 dark:border-neutral-700";

  return (
    <div className="space-y-4">
      {posts.length > 0 && (
        <div className="text-sm text-neutral-500">
          수정할 글:{" "}
          <select
            className="rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
            defaultValue={initial?.slug ?? ""}
            onChange={(e) => {
              const s = e.target.value;
              window.location.href = s ? `/write?slug=${s}` : "/write";
            }}
          >
            <option value="">+ 새 글</option>
            {posts.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
          </select>
        </div>
      )}

      <input className={input} placeholder="slug (영소문자-하이픈, 파일명)" value={form.slug}
        onChange={(e) => set("slug", e.target.value)} disabled={!!initial} />
      <input className={input} placeholder="제목" value={form.title}
        onChange={(e) => set("title", e.target.value)} />
      <div className="flex gap-3">
        <input className={input} placeholder="날짜 (YYYY-MM-DD, 비우면 오늘)" value={form.date}
          onChange={(e) => set("date", e.target.value)} />
        <input className={input} placeholder="카테고리" value={form.category}
          onChange={(e) => set("category", e.target.value)} />
      </div>
      <input className={input} placeholder="태그 (쉼표로 구분)" value={form.tags}
        onChange={(e) => set("tags", e.target.value)} />
      <input className={input} placeholder="요약" value={form.summary}
        onChange={(e) => set("summary", e.target.value)} />
      <textarea className={`${input} min-h-[300px] font-mono`} placeholder="본문 (MDX)" value={form.content}
        onChange={(e) => set("content", e.target.value)} />

      <div className="flex items-center gap-4">
        <button onClick={save}
          className="rounded bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900">
          {initial ? "수정 완료" : "저장"}
        </button>
        {msg && <span className="text-sm text-neutral-500">{msg}</span>}
      </div>
    </div>
  );
}
