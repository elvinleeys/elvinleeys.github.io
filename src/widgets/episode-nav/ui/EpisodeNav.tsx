import Link from "next/link";
import type { Episode } from "@/entities/episode";
import { Icon } from "@/shared/ui/Icon";
import { PictureSlot } from "@/shared/ui/PictureSlot";

const CARD = "flex min-w-0 items-center gap-[16px] rounded-[8px] border border-line bg-surface p-[16px]";

export function EpisodeNav({ slug, episodes, no }: { slug: string; episodes: Episode[]; no: number }) {
  const cards = [
    { target: no - 1, label: "이전 화", none: "첫 번째 에피소드예요", next: false },
    { target: no + 1, label: "다음 화", none: "마지막 에피소드예요", next: true },
  ];
  return (
    <nav
      aria-label="다른 에피소드"
      data-reveal="solo"
      className="grid grid-cols-2 gap-[16px] max-md:grid-cols-1 max-md:gap-[10px]"
    >
      {cards.map(({ target, label, none, next }) => {
        const episode = episodes[target - 1];
        const text = (
          <span className={`flex min-w-0 flex-1 flex-col gap-[6px] ${next ? "items-end text-right" : ""}`}>
            <span
              className={`inline-flex items-center gap-[6px] text-[13px] text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent ${next ? "flex-row-reverse" : ""}`}
            >
              <Icon
                name="arrow"
                size={18}
                className={`transition-transform duration-250 ease-spring ${next ? "group-hover:translate-x-[2px]" : "rotate-180 group-hover:-translate-x-[2px]"}`}
              />
              {episode ? `${label} · ${target}화` : label}
            </span>
            {episode ? (
              <span className="text-[17px] leading-[1.4] font-bold">{episode.title}</span>
            ) : (
              <span className="text-[16px] font-semibold text-muted">{none}</span>
            )}
          </span>
        );
        if (!episode)
          return (
            <div key={label} className={`${CARD} opacity-60 max-md:hidden`}>
              {text}
            </div>
          );
        return (
          <Link
            key={label}
            href={`/projects/${slug}/episodes/${target}/`}
            className={`glow group ${CARD} ${next ? "" : "flex-row-reverse"}`}
          >
            <PictureSlot
              {...episode.thumbnail}
              className="flex-[0_0_120px] rounded-[6px] p-[6px] text-[11px] max-md:basis-[96px]"
            />
            {text}
          </Link>
        );
      })}
    </nav>
  );
}
