"use client";

import { useEffect } from "react";
import { smoothScrollTo } from "../lib/smoothScroll";

/** 모든 페이지 공통: .glow 카드의 마우스 빛 위치, #링크의 부드러운 스크롤 */
export function PageEffects() {
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const card = e.target instanceof Element ? e.target.closest<HTMLElement>(".glow") : null;
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--x", `${e.clientX - box.left}px`);
        card.style.setProperty("--y", `${e.clientY - box.top}px`);
      });
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      const target = link && document.getElementById(link.getAttribute("href")!.slice(1));
      if (!target) return;
      e.preventDefault();
      history.replaceState(history.state, "", link.getAttribute("href"));
      smoothScrollTo(target);
      // 키보드 사용자가 이동한 곳부터 이어서 탐색할 수 있게 한다
      target.focus({ preventScroll: true });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
