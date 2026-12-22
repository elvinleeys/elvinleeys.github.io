import { profile, type CareerType } from "@/entities/profile";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { CareerRail } from "./CareerRail";

const TONE: Record<CareerType, string> = {
  학력: "border-teal text-teal",
  경력: "border-orange text-orange",
  교육: "border-blue text-blue",
};

export function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="flex scroll-mt-[64px] flex-col gap-[48px] border-t border-line px-[56px] pt-[64px] pb-[16px] outline-none max-md:gap-[32px] max-md:px-[20px] max-md:pt-[44px] max-md:pb-[8px]"
    >
      <div className="flex flex-col gap-[14px]">
        <SectionHeading {...profile.sections.experience} />
        <p data-reveal className="text-[17px] leading-[1.7] text-sub">
          {profile.careersIntro}
        </p>
      </div>
      <CareerRail>
        {profile.careers.map(({ period, type, title, org, desc }, i) => (
          <li
            key={period}
            data-reveal="solo"
            data-career
            className="group relative grid grid-cols-[180px_48px_minmax(0,1fr)] pb-[48px] max-md:grid-cols-[28px_minmax(0,1fr)] max-md:gap-x-[12px] max-md:pb-[36px]"
          >
            <div className="flex flex-col items-end gap-[8px] pt-px font-mono text-[13px] text-muted max-md:col-start-2 max-md:row-start-1 max-md:mb-[8px] max-md:flex-row max-md:items-center max-md:gap-[10px]">
              <span className="transition-colors duration-100 group-data-on:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{period}</span>
            </div>
            <span
              data-dot
              aria-hidden="true"
              className="relative z-1 mt-[3px] size-[14px] justify-self-center rounded-full border-2 border-border bg-bg transition-[background,border-color,box-shadow] duration-100 group-data-on:border-accent group-data-on:bg-accent group-data-on:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_22%,transparent)] max-md:col-start-1 max-md:row-start-1 max-md:mt-[2px]"
            />
            <div className="min-w-0 max-md:col-start-2 max-md:row-start-2">
              <span
                className={`inline-block rounded-full border px-[10px] py-[2px] text-[12px] font-medium ${TONE[type]}`}
              >
                {type}
              </span>
              <h3 className="mt-[10px] text-[20px] font-bold max-md:text-[18px]">{title}</h3>
              <span className="mt-[4px] block text-[14px] text-muted">{org}</span>
              {desc && <p className="mt-[8px] text-[15px] leading-[1.7] text-sub">{desc}</p>}
            </div>
          </li>
        ))}
      </CareerRail>
    </section>
  );
}
