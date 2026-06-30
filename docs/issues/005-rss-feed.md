---
tags:
  - project/dev-blog
id: 005
slug: rss-feed
status: done
priority: 6
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: [001]
created: 2026-06-30
doctype: issue
---

# 005. RSS 피드

## 배경
PRD §범위(features_v1). 구독·공유용 RSS를 빌드 시 정적 생성.

## 수용 기준
- [x] Given 빌드가 끝나면, When `/rss.xml`(또는 `/feed.xml`)에 접근하면, Then 유효한 RSS 2.0 피드가 반환된다.
- [x] Given 글이 추가/수정되면, When 재빌드하면, Then 피드에 반영된다(최신순, title·link·date·summary 포함).

## 메모
- 구현: `app/rss.xml/route.ts` + `export const dynamic = "force-static"` → 빌드 시 정적 생성. XML 직접 작성(라이브러리 0), &<>" 이스케이프.
- 도메인: `NEXT_PUBLIC_SITE_URL` 환경변수, 미설정 시 `https://example.com` fallback. **배포 후 Vercel 환경변수로 실제 도메인 설정 필요**.
