import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

// 배포 도메인 확정 후 NEXT_PUBLIC_SITE_URL 환경변수로 교체 (Vercel 프로젝트 설정)
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/posts/${p.slug}`;
      const pubDate = p.date ? new Date(p.date).toUTCString() : "";
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${esc(p.category)}</category>
      <description>${esc(p.summary)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>dev-blog</title>
    <link>${SITE_URL}</link>
    <description>개발 성장 기록 겸 포트폴리오</description>
    <language>ko</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
