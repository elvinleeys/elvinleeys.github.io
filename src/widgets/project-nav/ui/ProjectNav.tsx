import Link from "next/link";
import { projects } from "@/entities/project";
import { Icon } from "@/shared/ui/Icon";

export function ProjectNav({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const cards = [
    { project: projects[index - 1], label: "이전 프로젝트", next: false },
    { project: projects[index + 1], label: "다음 프로젝트", next: true },
  ];
  return (
    <nav
      aria-label="다른 프로젝트"
      className="mx-auto grid max-w-[1200px] grid-cols-2 gap-[16px] px-[56px] pb-[72px] max-md:gap-[10px] max-md:px-[20px]"
    >
      {cards.map(({ project, label, next }) =>
        project ? (
          <Link
            key={label}
            href={`/projects/${project.slug}/`}
            data-reveal
            className={`glow group flex flex-col gap-[6px] rounded-[8px] border border-line bg-surface px-[24px] py-[20px] max-md:p-[16px] ${next ? "items-end" : "items-start"}`}
          >
            <span
              className={`inline-flex items-center gap-[6px] text-[13px] text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent ${next ? "flex-row-reverse" : ""}`}
            >
              <Icon
                name="arrow"
                size={18}
                className={`transition-transform duration-250 ease-spring ${next ? "group-hover:translate-x-[2px]" : "rotate-180 group-hover:-translate-x-[2px]"}`}
              />
              {label}
            </span>
            <span className="text-[20px] font-bold max-md:text-[16px] max-md:break-all">{project.name}</span>
          </Link>
        ) : (
          <span key={label} />
        ),
      )}
    </nav>
  );
}
