import type { ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";
import { RichText } from "@/shared/ui/RichText";
import { RoleRows } from "@/shared/ui/RoleRows";

export function RoleTable({ role }: { role: ProjectDetail["role"] }) {
  const { lead, summary, team, ai, phases, columns, rows, principle, checks } = role;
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
      <RoleRows rows={rows} columns={columns} />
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
