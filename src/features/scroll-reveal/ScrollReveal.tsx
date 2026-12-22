"use client";

import { useEffect } from "react";

/**
 * [data-reveal] 요소가 화면에 들어오면 아래에서 떠오르게 한다. 첫 화면에 이미 보이는 요소는 그대로 둔다.
 * data-reveal="edge": 페이지 맨 아래 요소라 바로 등장 / data-reveal="solo": 순서에 따른 지연 없이 등장
 * data-reveal-group="이름": 같은 이름 중 하나가 보이면 모두 함께 등장
 */
export function ScrollReveal({ bottomMargin }: { bottomMargin: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    const reset = (el: HTMLElement) => {
      delete el.dataset.rv;
      el.style.removeProperty("--d");
    };

    const siblings = new Map<Element | null, number>();
    for (const el of elements) {
      const n = siblings.get(el.parentElement) ?? 0;
      siblings.set(el.parentElement, n + 1);
      if (el.dataset.reveal !== "solo") el.style.setProperty("--d", `${Math.min(n, 5) * 0.16}s`);
      el.dataset.rv = "pre";
    }

    const show = (el: HTMLElement) => {
      if (el.dataset.rv !== "pre") return;
      el.dataset.rv = "go";
      timers.push(setTimeout(() => reset(el), 2100));
    };
    const onIntersect: IntersectionObserverCallback = (entries, observer) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const el = target as HTMLElement;
        const group = el.dataset.revealGroup;
        if (group) elements.filter((e) => e.dataset.revealGroup === group).forEach(show);
        else show(el);
      }
    };
    const inner = new IntersectionObserver(onIntersect, { rootMargin: `0px 0px ${bottomMargin} 0px`, threshold: 0.15 });
    const edge = new IntersectionObserver(onIntersect, { threshold: 0.15 });
    for (const el of elements) (el.dataset.reveal === "edge" ? edge : inner).observe(el);

    return () => {
      inner.disconnect();
      edge.disconnect();
      timers.forEach(clearTimeout);
      elements.forEach(reset);
    };
  }, [bottomMargin]);
  return null;
}
