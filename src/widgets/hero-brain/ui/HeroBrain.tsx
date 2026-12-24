import { profile } from "@/entities/profile";
import { Icon } from "@/shared/ui/Icon";
import { BrainScene } from "./BrainScene";

const { hero, resume } = profile;

const BUTTON =
  "group/cta inline-flex items-center gap-[8px] rounded-[6px] px-[26px] py-[14px] text-[16px] font-bold max-md:justify-center max-md:px-[10px] max-md:py-[13px] max-md:text-[15px]";
const BUTTON_ICON =
  "shrink-0 transition-transform duration-[250ms] ease-out-soft group-hover/cta:translate-y-[2px] group-focus-visible/cta:translate-y-[2px]";

export function HeroBrain() {
  return (
    <section
      id="top"
      tabIndex={-1}
      className="relative h-[820px] overflow-hidden bg-hero-bg outline-none max-md:h-auto max-md:pt-[64px] max-md:pb-[40px]"
    >
      <BrainScene />
      {/* 영화 화면처럼 위아래를 막는 띠 */}
      <div className="absolute inset-x-0 top-0 h-[64px] bg-hero-bar max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-[56px] bg-hero-bar max-md:hidden" />
      <div className="pointer-events-none absolute inset-x-0 top-[330px] h-[100px] bg-linear-to-b from-transparent to-hero-bg md:hidden" />

      <div className="absolute bottom-[96px] left-[32px] flex max-w-[940px] flex-col gap-[22px] rounded-[16px] px-[24px] py-[28px] transition-colors duration-300 max-md:relative max-md:bottom-auto max-md:left-auto max-md:z-2 max-md:mt-[350px] max-md:gap-[16px] max-md:py-0 md:focus-within:bg-hero-panel md:focus-within:backdrop-blur-[6px] md:hover:bg-hero-panel md:hover:backdrop-blur-[6px]">
        <span className="text-[15px] font-bold text-accent-text max-md:text-[13px]">{hero.label}</span>
        <h1 className="text-[52px] leading-[1.25] font-bold tracking-[-0.02em] text-hero-title max-md:text-[30px]">
          <span className="-mb-[.06em] block overflow-hidden pb-[.06em]">
            <span className="inline-block animate-title-up">{hero.greeting}</span>
          </span>
          <span className="-mb-[.06em] block overflow-hidden pb-[.06em]">
            <span className="inline-block animate-title-up [animation-delay:.18s]">
              <span className="relative isolate whitespace-nowrap after:absolute after:inset-x-[-.04em] after:bottom-[.06em] after:-z-1 after:h-[.3em] after:origin-left after:animate-highlight-in after:rounded-[.08em] after:bg-accent after:opacity-[.38]">
                {hero.highlight}
              </span>
              {hero.greetingEnd}
            </span>
          </span>
        </h1>
        <p className="max-w-[640px] text-[18px] leading-[1.7] text-hero-text max-md:text-[16px] max-md:leading-[1.65]">
          {hero.intro.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <ul className="flex flex-wrap gap-[8px] text-[14px] text-hero-sub max-md:gap-[6px] max-md:text-[12.5px]">
          {hero.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-[4px] bg-hero-chip px-[12px] py-[6px] whitespace-nowrap max-md:px-[10px] max-md:py-[5px]"
            >
              {chip}
            </li>
          ))}
        </ul>
        <div className="mt-[4px] flex flex-wrap gap-[12px] max-md:grid max-md:grid-cols-2 max-md:gap-[8px]">
          <a href="#projects" className={`${BUTTON} bg-ink text-bg`}>
            프로젝트 보기
            <Icon name="down" size={20} className={BUTTON_ICON} />
          </a>
          <a
            href={resume || undefined}
            download
            role="link"
            aria-disabled={!resume || undefined}
            aria-label={resume ? "이력서 PDF 내려받기" : "이력서 PDF (준비 중)"}
            className={`${BUTTON} bg-card-line text-ink aria-disabled:cursor-default`}
          >
            이력서 PDF
            <Icon name="download" size={20} className={BUTTON_ICON} />
          </a>
        </div>
      </div>

      <span className="pointer-events-none absolute right-[56px] bottom-[76px] rounded-[6px] bg-hero-panel px-[10px] py-[6px] font-mono text-[12px] text-hero-sub max-md:top-[380px] max-md:right-auto max-md:bottom-auto max-md:left-1/2 max-md:z-3 max-md:-translate-x-1/2 max-md:bg-transparent max-md:py-[4px] max-md:font-sans max-md:whitespace-nowrap max-md:text-muted">
        {hero.brainHint}
      </span>
    </section>
  );
}
