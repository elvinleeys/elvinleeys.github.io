import type { ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";

export function ProjectResults({ metrics, retrospective }: Pick<ProjectDetail, "metrics" | "retrospective">) {
  const notes = [
    ["잘한 점", retrospective.good],
    ["아쉬운 점", retrospective.bad],
    ["다음에 할 것", retrospective.next],
  ];
  return (
    <DetailSection id="result" eyebrow="Results" title="결과와 회고">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[16px]">
        {metrics.map(({ label, before, after, replaced }) => (
          <div
            key={label}
            data-reveal
            className="glow flex flex-col gap-[8px] rounded-[8px] border border-line bg-surface p-[20px]"
          >
            <span className="text-[13px] text-muted">{label}</span>
            {replaced ? (
              <s className="text-[14px] text-muted tabular-nums">{before}</s>
            ) : (
              <span className="text-[14px] text-muted tabular-nums">{before}</span>
            )}
            <span className="text-[26px] font-bold text-accent">{after}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[16px]">
        {notes.map(([title, text]) => (
          <div
            key={title}
            data-reveal
            className="glow flex flex-col gap-[10px] rounded-[8px] border border-line p-[20px]"
          >
            <h3 className="text-[16px] font-bold">{title}</h3>
            <p className="text-[15px] leading-[1.7] text-muted">{text}</p>
          </div>
        ))}
      </div>
    </DetailSection>
  );
}
