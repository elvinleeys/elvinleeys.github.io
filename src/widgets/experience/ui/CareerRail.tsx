"use client";

import { useEffect, useRef, type ReactNode } from "react";

// 항목이 나타나기 시작한 뒤 선이 그 항목에 닿을 수 있을 때까지의 시간 (글자가 거의 다 보이는 시점)
const REVEAL_LEAD = 480;
// 선이 목표 위치를 따라가는 속도. 클수록 느리다
const FOLLOW = 140;

/** 스크롤한 만큼 세로선을 채우고, 선이 닿은 항목에 data-on을 붙인다. 아직 나타나지 않은 항목 앞에서는 선이 기다린다. */
export function CareerRail({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    if (!root || !rail) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rows = [...root.querySelectorAll<HTMLElement>("[data-career]")];
    const waiting = new Set<HTMLElement>();
    const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
    let filled = 0;
    let raf = 0;
    let before = 0;

    // 등장 효과의 이동(transform)에 영향받지 않도록 offsetTop으로 잰다
    const dotCenter = (row: HTMLElement) => {
      const dot = row.querySelector<HTMLElement>("[data-dot]")!;
      return row.offsetTop + dot.offsetTop + dot.offsetHeight / 2 - rail.offsetTop;
    };
    const target = () => {
      const { top, height } = rail.getBoundingClientRect();
      const scrolled = Math.min(height, Math.max(0, window.innerHeight * 0.6 - top));
      const blocked = rows.find((row) => waiting.has(row));
      return blocked ? Math.min(scrolled, Math.max(0, dotCenter(blocked) - 12)) : scrolled;
    };
    const tick = (now: number) => {
      const goal = target();
      const step = 1 - Math.exp(-Math.min(50, now - before) / FOLLOW);
      before = now;
      filled = reduced.matches || Math.abs(goal - filled) < 0.5 ? goal : filled + (goal - filled) * step;
      rail.style.setProperty("--fill", `${filled}px`);
      for (const row of rows) row.toggleAttribute("data-on", filled > 0 && dotCenter(row) <= filled + 1);
      raf = filled === goal ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      if (raf) return;
      before = performance.now();
      raf = requestAnimationFrame(tick);
    };

    // ScrollReveal이 붙이는 data-rv를 보고 항목이 나타났는지 판단한다
    const observer = new MutationObserver((records) => {
      for (const { target } of records) {
        const row = target as HTMLElement;
        clearTimeout(timers.get(row));
        const arrive = () => {
          waiting.delete(row);
          update();
        };
        if (row.dataset.rv === "pre") waiting.add(row);
        else if (row.dataset.rv === "go") timers.set(row, setTimeout(arrive, REVEAL_LEAD));
        else arrive();
      }
    });
    for (const row of rows) observer.observe(row, { attributeFilter: ["data-rv"] });

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative max-w-[960px]">
      <span
        ref={railRef}
        aria-hidden="true"
        className="absolute top-[10px] bottom-[58px] left-[203px] w-[2px] rounded-[2px] bg-border max-md:left-[13px]"
      >
        <span className="absolute inset-x-0 top-0 h-(--fill) rounded-[2px] bg-accent" />
      </span>
      <ol className="relative">{children}</ol>
    </div>
  );
}
