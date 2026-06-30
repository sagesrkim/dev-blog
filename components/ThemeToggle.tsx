"use client";

import { useSyncExternalStore } from "react";

// <html>.dark 클래스(=외부 상태)를 읽는다. no-FOUC 스크립트가 초기값을 이미 설정함.
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb); // 다른 탭 동기화
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    listeners.forEach((l) => l());
  }

  return (
    <button
      onClick={toggle}
      aria-label="테마 전환"
      className="hover:text-neutral-900 dark:hover:text-neutral-100"
    >
      {dark ? "☀︎" : "☾"}
    </button>
  );
}
