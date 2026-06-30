---
tags:
  - project/dev-blog
id: 003
slug: search
status: done
priority: 3
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: [001]
created: 2026-06-30
doctype: issue
---

# 003. 검색 (클라이언트 사이드 전문 검색)

## 배경
PRD §범위. 빌드 시 `title+category+tags+본문`을 작은 JSON 인덱스로 만들고, 클라이언트에서 문자열 매칭으로 필터. 라이브러리 무의존.

## 수용 기준
- [x] Given 빌드가 끝나면, Then 글들의 검색 인덱스 JSON이 생성된다(title·category·tags·본문 텍스트 포함).
- [x] Given 검색창에 키워드를 입력하면, When 제목·태그·본문 중 어디든 매칭되면, Then 매칭 글 목록이 실시간으로 표시된다.
- [x] Given 매칭 결과가 없으면, Then "결과 없음" 상태가 표시된다.

## 메모
- 구현: 별도 JSON 파일 대신 서버 컴포넌트(`/search`)가 인덱스를 만들어 client 컴포넌트 prop으로 전달(Next가 HTML에 직렬화). 추가 fetch·라이브러리 0. AND 다중어 매칭.
- 순수 문자열 `includes`/소문자 비교로 시작. Fuse.js(오타 허용)·Pagefind(대규모)는 체감 부족 시 업그레이드(PRD 리스크).
- 인덱스 크기 임계 도달 시 본문 일부만 인덱싱하는 등 분할 검토(현재 YAGNI).
