import type { Episode } from "@/entities/episode";

export function EpisodePlayer({ title, video }: { title: string; video: Episode["video"] }) {
  return (
    <div className="px-[56px] max-md:px-[16px]">
      <div
        className={`relative aspect-[16/7] overflow-hidden rounded-t-[8px] text-[14px] text-muted max-md:aspect-video ${video.src ? "bg-episode-video" : "bg-surface"}`}
      >
        {video.src ? (
          <video controls playsInline preload="metadata" src={video.src} aria-label={title} className="size-full" />
        ) : (
          <>
            <p className="p-[24px]">{video.placeholder}</p>
            <svg
              width="88"
              height="88"
              viewBox="0 0 88 88"
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-1/2 fill-ink"
            >
              <circle cx="44" cy="44" r="42" className="fill-bg/55 stroke-ink" strokeWidth="2" />
              <path d="M36 28 L62 44 L36 60 Z" />
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
