import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/entities/project";
import { PreviewVideo } from "@/features/video-preview";

const TAG = "inline-flex items-center rounded-[6px] px-[9px] py-[4px] text-[12px] leading-[1.3] whitespace-nowrap";

export function ProjectCard({ project, number }: { project: Project; number: string }) {
  const { slug, name, category, summary, team, roles, heroImage, video } = project;
  return (
    <li data-reveal data-reveal-group="projects" className="flex-[0_0_400px] snap-start max-md:basis-[80vw]">
      <Link
        href={`/projects/${slug}/`}
        draggable={false}
        className="glow group flex h-full flex-col overflow-hidden rounded-[12px] border border-card-line bg-surface transition-[translate,border-color] duration-300 hover:-translate-y-[4px] hover:border-accent focus-visible:-translate-y-[4px] focus-visible:border-accent"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <div className="absolute inset-0 bg-toggle transition-transform duration-500 group-hover:not-group-data-playing:scale-105">
            <Image src={heroImage} alt="" fill sizes="400px" draggable={false} className="object-cover object-right" />
            <PreviewVideo src={video.src} start={video.previewStart} length={video.previewLength} />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-[8px] bg-linear-to-b from-black/5 to-black/45 text-[13px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-playing:opacity-0"
          >
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="21" className="fill-black/55 stroke-white" strokeWidth="1.5" />
              <path d="M18 14 L31 22 L18 30 Z" fill="currentColor" />
            </svg>
            <span>미리보기</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-[10px] px-[22px] pt-[20px] pb-[22px]">
          <div className="flex items-center gap-[10px] text-[12px]">
            <span className="font-mono font-medium text-accent">{number}</span>
            <span className="ml-auto rounded-full border border-card-line px-[10px] py-[4px] text-sub">{category}</span>
          </div>
          <h3 className="mt-[2px] text-[22px] font-bold tracking-[-0.01em]">{name}</h3>
          <p className="text-[14px] leading-[1.6] text-sub">{summary}</p>
          <div className="mt-auto flex items-center justify-between gap-[12px] border-t border-line pt-[14px]">
            <span className="flex min-w-0 flex-wrap gap-[6px]">
              <span className={`${TAG} bg-chip text-sub`}>{team}</span>
              {roles.map((role) => (
                <span key={role} className={`${TAG} bg-accent/14 font-semibold text-accent-text`}>
                  {role}
                </span>
              ))}
            </span>
            <span className="shrink-0 text-[13px] font-bold transition-colors duration-200 group-hover:text-accent">
              <span className="max-md:hidden">프로젝트 </span>보기 →
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
