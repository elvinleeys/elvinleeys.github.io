import type { ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";

/** 상세 페이지 한 구역. id는 상단 목차 링크와 연결된다 */
export function DetailSection({
  id,
  eyebrow,
  title,
  note,
  lead,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  note?: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1} className="flex scroll-mt-[122px] flex-col gap-[28px] pt-[72px] outline-none">
      <SectionHeading eyebrow={eyebrow} title={title} note={note}>
        {lead}
      </SectionHeading>
      {children}
    </section>
  );
}
