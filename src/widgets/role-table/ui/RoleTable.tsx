import type { ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";
import { RichText } from "@/shared/ui/RichText";

const TAG = "rounded-[6px] px-[8px] py-[3px] text-[12px] leading-[normal] font-semibold";
const MINE = <span className={`${TAG} bg-accent-soft text-accent-text`}>나</span>;
const AI = <span className={`${TAG} bg-toggle text-sub`}>AI</span>;
const ROW =
  "grid grid-cols-[20%_55%_25%] border-line not-last:border-b max-md:grid-cols-1 max-md:overflow-hidden max-md:rounded-[12px] max-md:border max-md:border-border";
const HEAD = "flex items-center gap-[8px] bg-table-head px-[22px] py-[13px] text-[13px] text-muted";
const CELL = "px-[22px] py-[17px] leading-[1.6] max-md:py-[12px]";

export function RoleTable({ role }: { role: ProjectDetail["role"] }) {
  const { lead, summary, team, ai, phases, columns = ["내가 한 일", "AI가 한 일"], rows, principle, checks } = role;
  return (
    <DetailSection
      id="role"
      eyebrow="My Role"
      title="내 역할"
      note={summary}
      lead={
        <p className="mt-[8px] text-[24px] leading-[1.45] font-semibold tracking-[-0.01em] max-md:text-[19px]">
          <RichText text={lead} strong="font-semibold text-accent" />
        </p>
      }
    >
      <div className="flex flex-wrap gap-[10px] text-[14px] text-muted">
        {[
          ["팀", team],
          ["AI", ai],
        ].map(([label, value]) => (
          <span key={label} className="inline-flex gap-[8px] rounded-full border border-border px-[14px] py-[7px]">
            {label} <strong className="font-semibold text-ink">{value}</strong>
          </span>
        ))}
      </div>
      {phases && (
        <div className="flex flex-wrap gap-[16px]">
          {phases.map(({ label, title, desc }, i) => {
            const latest = i === phases.length - 1;
            return (
              <div
                key={label}
                data-reveal
                className={`glow flex flex-[1_1_300px] flex-col gap-[8px] rounded-[8px] border bg-surface p-[20px] ${latest ? "border-accent" : "border-line"}`}
              >
                <span className={`text-[12px] tabular-nums ${latest ? "text-accent" : "text-muted"}`}>{label}</span>
                <span className="text-[17px] font-bold">{title}</span>
                <span className="text-[14px] leading-[1.6] text-muted">{desc}</span>
              </div>
            );
          })}
        </div>
      )}
      <div
        role="table"
        aria-label="기능별로 내가 한 일과 AI가 한 일"
        className="overflow-hidden rounded-[12px] border border-border max-md:flex max-md:flex-col max-md:gap-[12px] max-md:overflow-visible max-md:rounded-none max-md:border-0"
      >
        <div role="row" className={`${ROW} max-md:sr-only`}>
          <div role="columnheader" className={HEAD}>
            맡은 기능
          </div>
          <div role="columnheader" className={HEAD}>
            {MINE} {columns[0]}
          </div>
          <div role="columnheader" className={HEAD}>
            {AI} {columns[1]}
          </div>
        </div>
        {rows.map(({ feature, point, mine, ai }) => (
          <div key={feature} role="row" className={ROW}>
            <div
              role="rowheader"
              className={`${CELL} bg-table-feature text-[15px] font-semibold max-md:pt-[17px] max-md:pb-[6px]`}
            >
              {feature}
            </div>
            <div
              role="cell"
              className={`${CELL} border-l border-line bg-table-me text-[15px] text-hero-sub max-md:border-l-0 max-md:pb-[17px]`}
            >
              <span aria-hidden="true" className="mr-[8px] md:hidden">
                {MINE}
              </span>
              <strong className="mr-[8px] font-semibold text-accent-text">{point}</strong>
              {mine}
            </div>
            <div
              role="cell"
              className={`${CELL} border-l border-line bg-table-ai text-[14px] text-muted max-md:border-t max-md:border-l-0`}
            >
              <span aria-hidden="true" className="mr-[8px] md:hidden">
                {AI}
              </span>
              {ai}
            </div>
          </div>
        ))}
      </div>
      {principle && (
        <p className="text-[14px] text-muted">
          <strong className="mr-[10px] font-semibold text-accent">원칙</strong>
          {principle}
        </p>
      )}
      {checks && (
        <div className="flex flex-wrap items-center gap-[10px] text-[14px] text-muted">
          <strong className="mr-[4px] font-semibold text-accent">검증</strong>
          {checks.map((check) => (
            <span key={check} className="rounded-full border border-border px-[12px] py-[6px]">
              <RichText text={check} strong="font-semibold text-ink" />
            </span>
          ))}
          <span>자세한 과정은 문제 해결 에피소드에서</span>
        </div>
      )}
    </DetailSection>
  );
}
