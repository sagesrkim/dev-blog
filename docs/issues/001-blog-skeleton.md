---
tags:
  - project/dev-blog
id: 001
slug: blog-skeleton
status: done
priority: 1
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: []
created: 2026-06-30
doctype: issue
---

# 001. 블로그 골격 + 첫 글 배포 (Walking Skeleton)

## 배경
PRD §범위(포함). 끝에서 끝까지 동작하는 최소 사이트: Next.js + Tailwind, `content/*.mdx`를 읽어 글 목록(홈)·글 상세·About를 보여주고 Vercel에 배포. 이후 모든 이슈가 이 골격 위에 얹힌다.

## 수용 기준
- [x] Given `content/`에 `.mdx` 글 1개(frontmatter: title, date, category, tags, summary)가 있을 때, When 홈(`/`)에 접속하면, Then 글 제목·날짜·요약이 목록으로 표시된다. (검증: prerendered index.html에 제목·요약·카테고리 포함)
- [x] Given 목록의 글을 클릭하면, When 상세 페이지(`/posts/[slug]`)가 열리면, Then MDX 본문이 렌더링된다(코드블록은 plain `<pre>`로 충분). (검증: hello-world.html에 본문·`<pre>` 코드블록 렌더)
- [x] Given `/about` 접속 시, Then 정적 소개 페이지가 표시된다. (검증: about.html static prerender)
- [ ] Given GitHub 개인 레포에 push하면, When Vercel이 연동돼 있으면, Then 자동 배포되고 공개 URL로 접근된다. (배포 준비 완료: 전 라우트 static/SSG, Vercel zero-config. 실제 push/연결은 사용자 작업으로 미검증)

## 메모
- 패키지 매니저: **pnpm** (Vercel 자동 감지). `packageManager` 필드·`pnpm-lock.yaml` 커밋.
- **실제 설치 버전: Next 16.2.9 + React 19.2 + Tailwind 4** (create-next-app@latest 결과). 합의 시점 Next 15 가정 → 16으로 시작(15 EOL 2026-10 회피). App Router 모델 동일.
- 번들러는 Next.js 자체(Turbopack). Vite 미사용.
- MDX 파싱: **gray-matter + next-mdx-remote 6.0.0(rsc)** 확정. Contentlayer는 PRD대로 배제.
- 디자인은 Tailwind 직접 최소 구성. 스타터 템플릿 X. **기조: 깔끔한 화이트 배경**(라이트 기본), 넉넉한 여백·타이포 중심. 다크모드 토글은 004에서.
- slug는 파일명 기준. frontmatter 스키마 최소 검증 둘지는 구현 시 판단(YAGNI 우선).
