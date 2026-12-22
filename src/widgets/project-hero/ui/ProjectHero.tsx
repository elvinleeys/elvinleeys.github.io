import type { Project, ProjectDetail } from "@/entities/project";

const BUTTON =
  "inline-flex items-center gap-[10px] rounded-[6px] py-[13px] text-[15px] font-bold transition-opacity duration-200 hover:opacity-85 max-md:justify-center max-md:px-[10px]";

export function ProjectHero({ project, detail }: { project: Project; detail: ProjectDetail }) {
  const { label, award, tagline, period, facts, links, linkNote, heroAlt, alwaysDarkHero } = detail;
  return (
    <section
      data-theme={alwaysDarkHero ? "dark" : undefined}
      className="relative h-[560px] overflow-hidden bg-bg text-ink max-md:flex max-md:h-auto max-md:flex-col"
    >
      <div className="absolute inset-0 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[150px] after:bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--bg)_55%,transparent)_45%,color-mix(in_srgb,var(--bg)_90%,transparent)_80%,var(--bg))] max-md:relative max-md:aspect-[4/3] max-md:after:h-[96px]">
        <picture>
          <source media="(max-width: 767px)" srcSet={project.heroImageMobile} />
          <img
            src={project.heroImage}
            alt={heroAlt}
            fetchPriority="high"
            className="block size-full object-cover object-right"
          />
        </picture>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[820px] bg-detail-panel mask-[linear-gradient(90deg,#000_540px,rgb(0_0_0/.72)_610px,rgb(0_0_0/.4)_680px,rgb(0_0_0/.14)_750px,transparent)] max-md:hidden"
      />
      <div className="absolute inset-y-0 left-0 flex w-[640px] flex-col justify-end gap-[16px] px-[56px] pt-[32px] pb-[48px] max-md:relative max-md:w-auto max-md:bg-detail-panel max-md:p-[20px] max-md:pb-[32px]">
        <span className={`text-[14px] font-bold ${award ? "text-gold" : "text-sub"}`}>{label}</span>
        <h1
          className={`leading-none font-bold tracking-[-0.02em] max-md:text-[44px] ${project.name.length > 10 ? "text-[60px]" : "text-[72px]"}`}
        >
          {project.name}
        </h1>
        <p className="text-[18px] leading-[1.7] text-hero-sub">{tagline}</p>
        <div className="flex flex-wrap gap-[10px] text-[14px] text-sub">
          <span className="font-bold text-accent">{period}</span>
          {facts.map((fact, i) => (
            <span key={fact} className="contents">
              {i > 0 && (
                <span aria-hidden="true" className="text-bar-before">
                  |
                </span>
              )}
              <span>{fact}</span>
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-[10px] max-md:grid max-md:grid-cols-2 max-md:gap-[8px]">
          {links.map(({ label, href }, i) => (
            <a
              key={label}
              href={href}
              className={`${BUTTON} max-md:last:odd:col-span-full ${i === 0 ? "bg-ink px-[24px] text-bg" : "bg-card-line px-[18px]"}`}
            >
              {i === 0 && (
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 2 L14 8 L4 14 Z" fill="currentColor" />
                </svg>
              )}
              {label}
            </a>
          ))}
        </div>
        {linkNote && <p className="text-[13px] text-muted">{linkNote}</p>}
      </div>
    </section>
  );
}
