---
tags:
  - project/dev-blog
id: 006
slug: local-editor
status: done
priority: 5
prd: docs/prd/2026-06-30-personal-dev-blog.md
depends_on: [001]
created: 2026-06-30
doctype: issue
---

# 006. 로컬 전용 글쓰기/수정 에디터

## 배경
PRD §사용자 시나리오 1, §리스크. dev 환경에서만 동작하는 글쓰기/수정 UI. 저장 시 `content/`에 `.mdx` 파일을 write → git push로 배포. production 번들에는 미포함(정적 원칙 핵심).

## 수용 기준
- [x] Given `npm run dev` 환경에서 `/write`(또는 dev 전용 경로)에 접속하면, Then 제목·카테고리·태그·본문 입력 폼이 보인다.
- [x] Given 폼을 채우고 "저장"을 누르면, When dev API route가 호출되면, Then `content/`에 올바른 frontmatter를 가진 `.mdx` 파일이 생성된다.
- [x] Given 기존 글을 열어 수정하고 "수정 완료"를 누르면, Then 해당 `.mdx` 파일이 갱신된다.
- [x] Given `npm run build`로 production 빌드하면, Then 글쓰기 API/에디터 코드가 번들·라우트에 포함되지 않는다(`NODE_ENV` 가드 검증).

## 메모
- dev-only 가드: `process.env.NODE_ENV !== 'development'`이면 API route 404/비활성. production 누출이 가장 큰 리스크 → 마지막 수용 기준이 핵심.
- 파일 write는 Node fs 사용(dev 서버에서만 가능). 인증 불필요(로컬 한정).
- 검증: prod 빌드 시 `/write`=404(에디터 폼 미포함 확인), `/api/posts`=404 가드. dev에서 POST→`content/api-test.mdx` 생성·frontmatter 정확 확인 후 삭제. 수정은 동일 slug로 덮어쓰기(드롭다운 `?slug=`로 로드).
