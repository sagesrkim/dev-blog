---
tags:
  - project/dev-blog
id: 002
slug: category-tag-filter
status: done
priority: 2
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: [001]
created: 2026-06-30
doctype: issue
---

# 002. 카테고리/태그 분류 + 필터 뷰 (개발 DB)

## 배경
PRD §사용자 시나리오 2 (개발 DB). 단일 category + 다중 tags 체계로 글을 분류하고, 클릭으로 해당 글만 모아본다.

## 수용 기준
- [x] Given 글들이 frontmatter에 category 1개·tags 여러 개를 가질 때, When `/category/[name]`에 접속하면, Then 그 카테고리 글만 목록으로 표시된다.
- [x] Given `/tag/[name]`에 접속하면, Then 해당 태그가 달린 글만 표시된다.
- [x] Given 글 목록/상세에서 카테고리·태그 라벨을 클릭하면, Then 위 필터 뷰로 이동한다.
- [x] Given 전체 카테고리/태그 목록을 보고 싶을 때, Then 사용 중인 분류와 글 개수를 한눈에 확인할 수 있다.

## 메모
- 계층형 카테고리는 비목표(PRD). 단일 평면 category만.
- 분류 데이터는 글 목록 빌드 데이터에서 집계(별도 저장 X).
