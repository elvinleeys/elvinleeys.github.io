import type { ReactNode } from "react";

/** children은 제목과 note 사이에 들어간다 */
export function SectionHeading({
  eyebrow,
  title,
  note,
  children,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="flex flex-col gap-[10px]">
      <span className="text-[14px] font-medium tracking-[0.24em] text-accent uppercase max-md:text-[12px]">
        {eyebrow}
      </span>
      <h2 className="text-[40px] leading-[1.2] font-bold tracking-[-0.02em] max-md:text-[30px] max-md:whitespace-nowrap">
        {title}
      </h2>
      {children}
      {note && <p className="mt-[2px] text-[16px] text-muted max-md:text-[14px]">{note}</p>}
    </div>
  );
}
