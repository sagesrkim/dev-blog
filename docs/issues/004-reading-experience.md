---
tags:
  - project/dev-blog
id: 004
slug: reading-experience
status: done
priority: 4
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: [001]
created: 2026-06-30
doctype: issue
---

# 004. 읽기 경험: 코드 하이라이팅 + 다크모드

## 배경
PRD §범위(features_v1). 개발 블로그 핵심 읽기 경험. 코드블록 문법 강조(shiki/rehype)와 라이트/다크 테마 토글.

## 수용 기준
- [x] Given 글 본문에 코드블록이 있을 때, When 상세 페이지가 렌더되면, Then 언어별 문법 강조가 적용된다.
- [x] Given 다크모드 토글을 누르면, Then 테마가 전환되고 새로고침·재방문 시 선택이 유지된다.
- [x] Given 다크모드에서, Then 코드블록·본문 대비가 충분하다(접근성).

## 메모
- 하이라이팅은 빌드 시 정적 처리(rehype-pretty-code/shiki) 우선 — 런타임 JS 최소화.
- 다크모드는 Tailwind4 `@custom-variant dark` + class 전략, 저장은 localStorage, no-FOUC 인라인 스크립트. 기본=라이트(화이트). 별도 라이브러리 회피.
- 하이라이팅: rehype-pretty-code 듀얼테마(github-light/dark) → 토큰이 `--shiki-light/--shiki-dark` 변수로, `.dark`에서 전환.
- 검증: 빌드 통과 + post HTML에 shiki 출력·다크 변수 확인. 토글 클릭은 `pnpm dev` 브라우저에서 최종 확인 권장.
