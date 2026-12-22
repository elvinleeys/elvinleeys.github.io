"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/entities/profile";
import { projects } from "@/entities/project";
import { Icon } from "@/shared/ui/Icon";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";

const last = projects.length - 1;
const no = (i: number) => String(i + 1).padStart(2, "0");
const NAV =
  "relative inline-flex size-[40px] items-center justify-center rounded-full border border-border transition-colors duration-200 before:absolute before:-inset-[4px] enabled:hover:border-accent enabled:hover:text-accent disabled:border-current disabled:opacity-35 max-md:size-[36px]";

export function ProjectCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: last > 0 ? ((track.scrollWidth - track.clientWidth) * Math.max(0, Math.min(last, i))) / last : 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    const nearest = () => (maxScroll() > 0 ? Math.round((track.scrollLeft / maxScroll()) * last) : 0);

    const update = () => {
      const max = maxScroll();
      timelineRef.current?.style.setProperty("--p", `${max > 0 ? (track.scrollLeft / max) * 100 : 0}%`);
      setIndex(nearest());
      setEdge({ start: track.scrollLeft <= 1, end: track.scrollLeft >= max - 1 });
    };
    // 세로 휠을 가로 스크롤로 바꾼다. 끝에 닿으면 페이지가 이어서 내려간다.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (e.deltaY > 0 ? track.scrollLeft >= maxScroll() - 1 : track.scrollLeft <= 1) return;
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    };

    // 마우스로 끌어서 넘기기 (터치는 기본 스크롤)
    let pointer: number | null = null;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      pointer = e.pointerId;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      moved = false;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        track.dataset.dragging = "";
        track.setPointerCapture(e.pointerId);
      }
      if (moved) track.scrollLeft = startLeft - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (!moved) return;
      delete track.dataset.dragging;
      goTo(nearest());
    };
    // 끌고 난 뒤 손을 뗄 때 카드가 눌리지 않게 한다
    const onClick = (e: MouseEvent) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };

    update();
    const listeners = new AbortController();
    const { signal } = listeners;
    track.addEventListener("scroll", update, { passive: true, signal });
    window.addEventListener("resize", update, { signal });
    track.addEventListener("wheel", onWheel, { passive: false, signal });
    track.addEventListener("pointerdown", onDown, { signal });
    track.addEventListener("pointermove", onMove, { signal });
    track.addEventListener("pointerup", onUp, { signal });
    track.addEventListener("pointercancel", onUp, { signal });
    track.addEventListener("click", onClick, { capture: true, signal });
    return () => listeners.abort();
  }, []);

  const current = projects[index];

  return (
    <div className="flex flex-col gap-[24px]">
      <div className="flex flex-col gap-[6px]">
        <SectionHeading {...profile.sections.projects} />
        <span data-reveal className="text-[13px] text-muted max-md:text-[12px]">
          {profile.projectsHint}
        </span>
      </div>

      <ul
        ref={trackRef}
        aria-label="프로젝트 목록"
        className="-mx-[56px] flex cursor-grab [scrollbar-width:none] gap-[20px] overflow-x-auto overscroll-x-contain px-[56px] pt-[8px] pb-[12px] data-dragging:cursor-grabbing data-dragging:*:pointer-events-none max-md:-mx-[20px] max-md:snap-x max-md:snap-mandatory max-md:scroll-pl-[20px] max-md:gap-[14px] max-md:px-[20px]"
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} number={no(i)} />
        ))}
      </ul>

      <div ref={timelineRef} data-reveal data-reveal-group="projects" className="flex flex-col gap-[14px] pt-[8px]">
        <div className="flex flex-wrap items-center gap-[14px] max-md:flex-nowrap max-md:gap-x-[12px]">
          <span className="text-[13px] font-medium tracking-[0.2em] text-muted uppercase max-md:hidden">Timeline</span>
          <span
            aria-live="polite"
            className="min-w-0 flex-auto truncate font-mono text-[20px] font-medium max-md:text-[16px]"
          >
            {current.startDate}
            <span className="ml-[12px] text-accent">{current.name}</span>
          </span>
          <div className="ml-auto flex shrink-0 items-center gap-[12px]">
            <span className="font-mono text-[13px] text-muted max-md:hidden">
              <span className="text-ink">{no(index)}</span> / {no(last)}
            </span>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={edge.start}
              aria-label="이전 프로젝트"
              className={NAV}
            >
              <Icon name="left" size={18} strokeWidth={2.7} />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={edge.end}
              aria-label="다음 프로젝트"
              className={NAV}
            >
              <Icon name="right" size={18} strokeWidth={2.7} />
            </button>
          </div>
        </div>
        <div className="relative mx-[28px] h-[64px]">
          <span className="absolute inset-x-0 top-[15px] h-[2px] rounded-[2px] bg-border" />
          <span className="absolute top-[15px] left-0 h-[2px] w-(--p) rounded-[2px] bg-accent transition-[width] duration-150 ease-linear" />
          {projects.map(({ slug, name, startDate }, i) => (
            <button
              key={slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${no(i)} ${name}, ${startDate} 시작, 카드로 이동`}
              aria-current={i === index || undefined}
              data-done={i < index || undefined}
              style={{ "--x": `${last > 0 ? (i / last) * 100 : 0}%` }}
              className="group absolute top-0 left-(--x) -ml-[36px] flex min-h-[44px] w-[72px] flex-col items-center gap-[6px] font-mono text-muted transition-colors duration-300 focus-visible:rounded-[6px] aria-[current]:font-semibold aria-[current]:text-accent max-md:-ml-[30px] max-md:w-[60px]"
            >
              <span className="mt-[9px] size-[14px] rounded-full border-2 border-border bg-bg transition-[background,border-color,box-shadow] duration-300 group-hover:border-accent group-aria-[current]:border-accent group-aria-[current]:bg-accent group-aria-[current]:shadow-[0_0_0_5px_color-mix(in_srgb,var(--accent)_22%,transparent)] group-data-done:border-accent group-data-done:bg-accent" />
              <span className="text-[11px] max-md:hidden">{no(i)}</span>
              <span className="-mt-[4px] text-[12px] max-md:text-[10px]">{startDate}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
