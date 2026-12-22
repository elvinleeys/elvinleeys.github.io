import { profile } from "@/entities/profile";
import { Icon } from "@/shared/ui/Icon";

const links = profile.contacts.filter(({ icon }) => icon === "github" || icon === "email").reverse();

export function SiteFooter() {
  return (
    <footer
      data-reveal="edge"
      className="flex items-center justify-between gap-[16px] border-t border-line px-[56px] py-[28px] text-muted max-md:p-[20px]"
    >
      <span className="text-[14px] max-md:text-[12px]">{profile.copyright}</span>
      <div className="flex gap-[4px]">
        {links.map(({ icon, label, href }) => (
          <a
            key={icon}
            href={href}
            aria-label={label}
            className="relative inline-flex p-[8px] transition-colors before:absolute before:-inset-[3px] hover:text-ink"
          >
            <Icon name={icon} size={22} />
          </a>
        ))}
      </div>
    </footer>
  );
}
