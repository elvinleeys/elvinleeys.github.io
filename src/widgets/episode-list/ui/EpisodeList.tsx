"use client";

import { useRef } from "react";
import type { Episode } from "@/entities/episode";
import { useEpisodePagination } from "@/features/episode-pagination";
import { SwipeLink } from "@/features/swipe-link";
import { smoothScrollTo } from "@/shared/lib/smoothScroll";
import { DetailSection } from "@/shared/ui/DetailSection";
import { Icon } from "@/shared/ui/Icon";
import { PictureSlot } from "@/shared/ui/PictureSlot";

type Item = Pick<Episode, "title" | "summary" | "measured" | "thumbnail">;

export function EpisodeList({ slug, episodes }: { slug: string; episodes: Item[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { shown, expanded, label, toggle } = useEpisodePagination(episodes.length);

  const onToggle = () => {
    toggle();
    const section = listRef.current?.closest("section");
    if (expanded && section && section.getBoundingClientRect().top < 0) smoothScrollTo(section);
  };

  return (
    <DetailSection
      id="episodes"
      eyebrow="Troubleshooting"
      title="문제 해결 에피소드"
      note={`총 ${episodes.length}화 · 누르면 원인부터 해결까지`}
    >
      <ol ref={listRef} className={`flex flex-col border-b border-line ${label ? "max-md:pb-[16px]" : ""}`}>
        {episodes.map(({ title, summary, measured, thumbnail }, i) => (
          <li key={title} hidden={i >= shown} className={i >= 5 ? "animate-row-in" : ""}>
            <SwipeLink
              href={`/projects/${slug}/episodes/${i + 1}/`}
              hint={i === 0}
              action={
                <>
                  <Icon name="episode" size={24} />
                  재생
                </>
              }
              className="glow group border-t border-line transition-colors duration-200 -outline-offset-2 after:hidden md:hover:bg-chip"
            >
              <div
                data-reveal
                className="flex items-center gap-[20px] p-[16px] max-md:gap-[12px] max-md:px-[4px] max-md:py-[14px]"
              >
                <span className="min-w-[24px] shrink-0 text-center text-[24px] whitespace-nowrap text-muted">
                  {i + 1}
                </span>
                <PictureSlot
                  src={thumbnail.src}
                  placeholder="장면"
                  // 에피소드에서 목록(#episodes)으로 돌아오면 첫 캡처가 LCP가 된다
                  loading={i === 0 ? "eager" : undefined}
                  className="flex-[0_0_160px] rounded-[8px] p-[12px] text-[13px] max-md:basis-[88px]"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
                  <span className="text-[17px] font-bold">{title}</span>
                  <span className={`text-[13px] tabular-nums ${measured ? "text-accent" : "text-muted"}`}>
                    {summary}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-[4px] text-[14px] font-medium text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent">
                  재생
                  <Icon
                    name="chevron"
                    size={14}
                    className="transition-transform duration-250 ease-spring group-hover:translate-x-[2px]"
                  />
                </span>
              </div>
            </SwipeLink>
          </li>
        ))}
      </ol>
      {label && (
        <div className="-mt-[49px] flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={onToggle}
            className="relative z-2 inline-flex min-h-[42px] items-center gap-[6px] rounded-full border border-border bg-bg px-[18px] text-[14px] font-semibold transition-colors duration-200 before:absolute before:-inset-[2px] hover:border-accent hover:bg-chip"
          >
            {label}
            <Icon
              name="expand"
              size={18}
              strokeWidth={2}
              className={`transition-transform duration-250 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </DetailSection>
  );
}
