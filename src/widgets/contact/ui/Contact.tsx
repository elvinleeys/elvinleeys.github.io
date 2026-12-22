import { profile } from "@/entities/profile";
import { Icon } from "@/shared/ui/Icon";
import { SectionHeading } from "@/shared/ui/SectionHeading";

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="flex scroll-mt-[64px] flex-col gap-[48px] bg-[radial-gradient(ellipse_50%_60%_at_10%_100%,var(--ambient),transparent_70%),radial-gradient(ellipse_40%_40%_at_95%_20%,var(--ambient-weak),transparent_70%)] px-[56px] pt-[64px] pb-[128px] outline-none max-md:px-[20px] max-md:pt-[44px] max-md:pb-[88px]"
    >
      <div className="flex flex-col gap-[14px]">
        <SectionHeading {...profile.sections.contact} />
        <p
          data-reveal
          className="max-w-[860px] text-[26px] leading-[1.5] font-semibold tracking-[-0.01em] max-md:text-[20px]"
        >
          {profile.contactMessage.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-[20px] max-md:grid-cols-1 max-md:gap-[10px]">
        {profile.contacts.map(({ icon, label, text, href }) => (
          <a
            key={label}
            href={href}
            data-reveal
            className="glow group grid min-w-0 grid-cols-[28px_minmax(0,1fr)] items-center gap-x-[16px] gap-y-[2px] rounded-[10px] border border-card-line px-[24px] py-[22px] transition-colors duration-200 hover:border-accent hover:bg-surface max-md:px-[20px] max-md:py-[18px]"
          >
            <Icon
              name={icon}
              size={28}
              className="row-span-2 text-sub transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent"
            />
            <span className="text-[17px] font-bold">{label}</span>
            <span className="text-[15px] [overflow-wrap:anywhere] text-muted">{text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
