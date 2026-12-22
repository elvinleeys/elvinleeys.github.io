import type { ReactNode } from "react";

/** 비교 표, 막대, 체크 목록을 담는 카드 */
export function CompareCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="glow flex flex-col gap-[12px] rounded-[8px] border border-line bg-surface p-[24px]">
      <h3 className="text-[14px] text-muted">{title}</h3>
      {children}
    </div>
  );
}
