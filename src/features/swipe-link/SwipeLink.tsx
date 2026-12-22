"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const WIDTH = 96;
const mobile = "(max-width: 767px)";

/**
 * 좁은 화면에서 왼쪽으로 밀면 action이 드러나며 열리는 링크. 누르면 일반 링크처럼 열린다.
 * hint: 처음 화면에 보일 때 살짝 움직여 밀 수 있다는 것을 알려 준다
 */
export function SwipeLink({
  href,
  action,
  hint,
  className,
  children,
}: {
  href: string;
  action: ReactNode;
  hint?: boolean;
  className: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moving: false, moved: false, x: 0, y: 0, dx: 0 });

  const slide = (x: number, animate: boolean) => {
    const content = contentRef.current;
    if (!content) return;
    content.style.setProperty("--slide", `${x}px`);
    content.style.setProperty("--slide-time", animate ? "300ms" : "0ms");
  };

  useEffect(() => {
    const link = linkRef.current;
    if (!hint || !link || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !window.matchMedia(mobile).matches) return;
        observer.disconnect();
        const back = () => !drag.current.active && slide(0, true);
        timers.push(
          setTimeout(() => {
            if (drag.current.active) return;
            slide(-44, true);
            timers.push(setTimeout(back, 650));
          }, 500),
        );
      },
      { threshold: 0.9 },
    );
    observer.observe(link);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [hint]);

  const release = () => {
    const d = drag.current;
    d.active = false;
    if (!d.moving) return;
    d.moving = false;
    if (d.dx >= -60) return slide(0, true);
    slide(-WIDTH, true);
    setTimeout(() => router.push(href), 220);
  };

  return (
    <Link
      ref={linkRef}
      href={href}
      draggable={false}
      className={`relative block touch-pan-y overflow-hidden ${className}`}
      onPointerDown={(e) => {
        if (window.matchMedia(mobile).matches)
          drag.current = { active: true, moving: false, moved: false, x: e.clientX, y: e.clientY, dx: 0 };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.active) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.moving) {
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) d.moving = d.moved = true;
          else {
            if (Math.abs(dy) > 8) d.active = false;
            return;
          }
        }
        d.dx = Math.max(-WIDTH - 24, Math.min(0, dx));
        slide(d.dx, false);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      onClick={(e) => {
        // 민 뒤에 따라오는 클릭은 무시한다
        if (drag.current.moved) e.preventDefault();
        drag.current.moved = false;
      }}
    >
      <div
        ref={contentRef}
        className="relative z-1 translate-x-(--slide,0px) transition-[translate] duration-(--slide-time,0ms) ease-spring max-md:bg-bg"
      >
        {children}
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 right-0 flex w-[96px] flex-col items-center justify-center gap-[6px] border-l border-accent/20 bg-accent/10 text-[13px] leading-none font-semibold tracking-[-0.01em] text-accent md:hidden"
      >
        {action}
      </span>
    </Link>
  );
}
