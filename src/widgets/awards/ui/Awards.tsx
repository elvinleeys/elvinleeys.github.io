import { profile } from "@/entities/profile";
import { Icon } from "@/shared/ui/Icon";
import { SectionHeading } from "@/shared/ui/SectionHeading";

const TONE = {
  award: { icon: "border-gold/30 bg-gold/12 text-gold", title: "text-gold" },
  certificate: { icon: "border-blue/30 bg-blue/12 text-blue", title: "text-ink" },
};

export function Awards() {
  return (
    <div id="awards" tabIndex={-1} className="flex scroll-mt-[88px] flex-col gap-[20px] outline-none">
      <SectionHeading {...profile.sections.awards} />
      <ul className="flex flex-wrap gap-[16px]">
        {profile.awards.map(({ kind, meta, title, desc }) => (
          <li
            key={meta}
            data-reveal
            className="glow flex min-w-0 flex-[1_1_300px] items-center gap-[16px] rounded-[10px] border border-card-line bg-surface px-[22px] py-[18px]"
          >
            <span
              className={`inline-flex size-[48px] shrink-0 items-center justify-center rounded-[12px] border ${TONE[kind].icon}`}
            >
              <Icon name={kind} size={26} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
              <span className="text-[13px] text-muted">{meta}</span>
              <span className={`text-[17px] font-bold ${TONE[kind].title}`}>{title}</span>
              <span className="text-[14px] text-sub">{desc}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
