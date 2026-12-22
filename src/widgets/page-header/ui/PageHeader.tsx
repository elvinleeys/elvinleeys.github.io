import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/features/theme-toggle";
import { Icon } from "@/shared/ui/Icon";

/** 상세, 에피소드 페이지 상단. prefix는 좁은 화면에서 숨는다 */
export function PageHeader({
  backHref,
  prefix,
  backLabel,
  children,
}: {
  backHref: string;
  prefix?: string;
  backLabel: string;
  children?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-[64px] items-center justify-between gap-[12px] border-b border-header-line bg-bg/86 px-[56px] backdrop-blur-[10px] max-md:px-[16px]">
      <Link
        href={backHref}
        className="-ml-[4px] inline-flex min-h-[44px] items-center gap-[8px] pr-[4px] text-[15px] text-sub transition-colors duration-200 hover:text-accent max-md:text-[14px]"
      >
        <Icon name="left" size={18} strokeWidth={2.2} />
        <span>
          {prefix && <span className="max-md:hidden">{prefix} </span>}
          {backLabel}
        </span>
      </Link>
      <div className="flex items-center gap-[16px]">
        {children}
        <ThemeToggle />
      </div>
    </header>
  );
}
