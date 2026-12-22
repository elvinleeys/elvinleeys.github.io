"use client";

import { useEffect, useState } from "react";
import { profile, type Section } from "@/entities/profile";
import { ThemeToggle } from "@/features/theme-toggle";

const sections: Section[] = Object.values(profile.sections);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      const passed = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.35,
      );
      setCurrent((atEnd ? sections : passed).at(-1)?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 -mb-[64px] flex h-[64px] items-center justify-between border-b border-header-line px-[56px] backdrop-blur-[10px] transition-colors duration-300 max-md:px-[12px] ${scrolled ? "bg-hero-header-scrolled" : "bg-hero-header"}`}
    >
      <a
        href="#top"
        className="flex min-h-[44px] items-center text-[20px] font-bold whitespace-nowrap max-md:text-[17px] max-md:tracking-[-0.01em]"
      >
        <span className="max-md:hidden">{profile.nameEn}</span>
        <span className="md:hidden">{profile.name}</span>
      </a>
      <nav
        aria-label="주요 메뉴"
        className="flex shrink-0 items-center gap-[8px] text-[15px] max-md:gap-0 max-md:text-[13.5px] max-[400px]:text-[13px]"
      >
        {sections.map(({ id, nav, navSuffix, navKo }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id || undefined}
            className="group flex min-h-[44px] items-center px-[14px] whitespace-nowrap max-md:px-[6px] max-[400px]:px-[4px]"
          >
            {/* 데스크톱: 영문이 보이다가 마우스를 올리면 한글로 넘어간다. 모바일: 한글만 */}
            <span className="inline-grid justify-items-center overflow-hidden leading-[1.25] *:[grid-area:1/1] *:transition-[translate,color] *:duration-[350ms] *:ease-out-soft">
              <span className="group-hover:translate-y-[-105%] group-focus-visible:translate-y-[-105%] max-md:sr-only">
                {nav}
                {navSuffix && <span className="max-[880px]:hidden">{navSuffix}</span>}
              </span>
              <span
                aria-hidden="true"
                className="text-accent group-hover:translate-y-0 group-focus-visible:translate-y-0 max-md:text-inherit max-md:group-aria-[current]:text-accent md:translate-y-[105%]"
              >
                {navKo}
              </span>
            </span>
          </a>
        ))}
        <span className="ml-[10px] flex max-md:ml-[4px]">
          <ThemeToggle />
        </span>
      </nav>
    </header>
  );
}
