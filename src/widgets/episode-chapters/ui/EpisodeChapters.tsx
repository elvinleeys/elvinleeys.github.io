"use client";

import { useEffect, useRef, useState } from "react";

const chapters = [
  { id: "problem", label: "문제" },
  { id: "cause", label: "원인" },
  { id: "solution", label: "해결 과정" },
  { id: "result", label: "결과" },
];
const LINE = 170; // 상단 바 바로 아래. 이 선을 지난 만큼이 진행률이다

export function EpisodeChapters() {
  const navRef = useRef<HTMLElement>(null);
  const locked = useRef<number | null>(null); // 눌러서 이동하는 동안 누른 챕터를 고정한다
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const update = () => {
      const atEnd = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
      let now = 0;
      chapters.forEach(({ id }, i) => {
        const section = document.getElementById(id);
        if (!section) return;
        const { top, height } = section.getBoundingClientRect();
        if (top <= LINE || atEnd) now = i;
        const p = atEnd ? 1 : Math.max(0, Math.min(1, (LINE - top) / Math.max(1, height)));
        (navRef.current?.children[i] as HTMLElement | undefined)?.style.setProperty("--p", `${(p * 100).toFixed(1)}%`);
      });
      setCurrent(locked.current ?? now);
    };
    const unlock = () => {
      if (locked.current === null) return;
      locked.current = null;
      update();
    };
    update();
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener("scroll", update, options);
    for (const type of ["wheel", "touchstart", "keydown"]) window.addEventListener(type, unlock, options);
    return () => listeners.abort();
  }, []);

  return (
    <div className="sticky top-[64px] z-15 bg-bg px-[56px] max-md:px-[16px]">
      <nav
        ref={navRef}
        aria-label="챕터"
        className="grid grid-cols-4 gap-[4px] rounded-b-[8px] bg-surface-2 px-[16px] pt-[14px] pb-[18px] max-md:gap-[6px] max-md:px-[12px] max-md:pt-[12px] max-md:pb-[14px]"
      >
        {chapters.map(({ id, label }, i) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === i || undefined}
            onClick={() => {
              locked.current = i;
              setCurrent(i);
            }}
            className="relative flex flex-col gap-[8px] text-[13px] text-muted transition-colors duration-250 before:absolute before:-inset-y-[12px] before:inset-x-0 hover:text-ink aria-[current]:font-semibold aria-[current]:text-accent max-md:text-[12px]"
          >
            <span className="h-[4px] rounded-[2px] bg-[linear-gradient(to_right,var(--accent)_var(--p,0%),var(--track)_var(--p,0%))]" />
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
