import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// dev 전용. production 번들에서는 항상 404 — 배포본은 순수 정적 유지.
const DEV = process.env.NODE_ENV === "development";

type Payload = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  content: string;
};

export async function POST(req: Request) {
  if (!DEV) return new Response("Not found", { status: 404 });

  const body = (await req.json()) as Partial<Payload>;
  const slug = (body.slug ?? "").trim();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return Response.json({ error: "slug은 영소문자·숫자·하이픈만" }, { status: 400 });
  }

  const file = matter.stringify(body.content ?? "", {
    title: body.title ?? slug,
    date: body.date || new Date().toISOString().slice(0, 10),
    category: body.category ?? "uncategorized",
    tags: Array.isArray(body.tags) ? body.tags : [],
    summary: body.summary ?? "",
  });

  const dir = path.join(process.cwd(), "content");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.mdx`), file, "utf8");

  return Response.json({ ok: true, slug });
}
