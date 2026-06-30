import Link from "next/link";

// 주인장 소개 — 여기 값만 고치면 됩니다.
const profile = {
  name: "김새롬",
  role: "프론트엔드 개발자",
  blurb: "Next.js · React · Three.js. 배운 것을 기록합니다.",
  links: [
    { label: "GitHub", href: "https://github.com/sagesrkim" },
    { label: "About", href: "/about" },
  ],
};

export default function Profile() {
  return (
    <div className="text-sm">
      <div className="mb-2 h-12 w-12 rounded-full bg-neutral-200 dark:bg-neutral-800" />
      <p className="font-semibold">{profile.name}</p>
      <p className="text-neutral-500">{profile.role}</p>
      <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400">{profile.blurb}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-neutral-500">
        {profile.links.map((l) => (
          <Link key={l.label} href={l.href} className="hover:text-neutral-900 dark:hover:text-neutral-100">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
