import type { ReactNode } from "react";
import type { ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";

/** children은 기술 카드 위에 놓일 시스템 구성도 */
export function TechStack({
  stack,
  note,
  children,
}: {
  stack: ProjectDetail["stack"];
  note?: string;
  children: ReactNode;
}) {
  return (
    <DetailSection id="tech" eyebrow="Tech" title="기술과 구조" note="무엇으로, 어떻게 연결했나요">
      {children}
      {note && <p className="text-[15px] leading-[1.6] text-muted">{note}</p>}
      <ul className="grid grid-cols-3 gap-[12px] max-md:grid-cols-1">
        {stack.map(({ area, name, reason }) => (
          <li
            key={name}
            data-reveal
            className="glow flex flex-col gap-[6px] rounded-[8px] border border-line bg-surface p-[16px]"
          >
            <span className="text-[12px] text-muted">{area}</span>
            <span className="text-[16px] font-bold">{name}</span>
            <span className="text-[13px] leading-[1.5] text-muted">{reason}</span>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
