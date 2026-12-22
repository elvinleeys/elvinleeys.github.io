"use client";

import { useEffect, useRef, useState } from "react";

const tabs = [
  { id: "overview", label: "소개" },
  { id: "screens", label: "주요 화면" },
  { id: "role", label: "내 역할" },
  { id: "tech", label: "기술과 구조" },
  { id: "episodes", label: "문제 해결" },
  { id: "result", label: "결과와 회고" },
];

export function SectionTabs() {
  const listRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState("");
  const [more, setMore] = useState({ left: false, right: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onScroll = () => {
      const passed = tabs.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.35,
      );
      // 마지막 구역이 짧아 기준선에 닿지 못해도, 끝이 보이면 마지막 탭으로 본다
      const end = document.getElementById("result")?.getBoundingClientRect().bottom ?? Infinity;
      setCurrent((passed.length && end <= window.innerHeight ? tabs : passed).at(-1)?.id ?? "");
    };
    const onEdge = () => {
      const max = list.scrollWidth - list.clientWidth;
      setMore({ left: list.scrollLeft > 2, right: list.scrollLeft < max - 2 });
    };
    onScroll();
    onEdge();
    const listeners = new AbortController();
    const { signal } = listeners;
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onEdge, { signal });
    list.addEventListener("scroll", onEdge, { passive: true, signal });
    return () => listeners.abort();
  }, []);

  // 좁은 화면에서는 현재 탭이 가운데 오도록 탭 줄을 옮긴다
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !tab) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [current]);

  return (
    <nav
      aria-label="상세 목차"
      className="sticky top-[64px] z-15 border-b border-line bg-bg/80 backdrop-blur-[16px] backdrop-saturate-[1.4]"
    >
      <div
        ref={listRef}
        className={`relative flex [scrollbar-width:none] gap-[28px] overflow-x-auto px-[56px] max-md:gap-[20px] max-md:px-[20px] ${more.left ? "mask-l-from-[calc(100%-40px)]" : ""} ${more.right ? "mask-r-from-[calc(100%-40px)]" : ""}`}
      >
        {tabs.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id || undefined}
            className="px-[4px] py-[14px] text-[15px] whitespace-nowrap text-sub transition-colors duration-250 -outline-offset-2 hover:text-ink aria-[current]:text-accent"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
