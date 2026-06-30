export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="prose">
      <h1 className="mb-4 text-2xl font-bold tracking-tight">About</h1>
      <p>
        개발 학습과 성장을 기록하고, 포트폴리오로 공유하기 위한 공간입니다.
        프론트엔드(Next.js·React·Three.js)를 중심으로 작업합니다.
      </p>
      <p>
        글은 카테고리와 태그로 분류해 개인 개발 DB처럼 쌓아둡니다.
      </p>
    </div>
  );
}
