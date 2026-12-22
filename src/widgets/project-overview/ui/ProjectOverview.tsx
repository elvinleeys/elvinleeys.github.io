import type { ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";
import { RichText } from "@/shared/ui/RichText";

export function ProjectOverview({ overview }: { overview: ProjectDetail["overview"] }) {
  const { lead, flows, flowNote, points, info } = overview;
  return (
    <DetailSection id="overview" eyebrow="Overview" title="소개" note="어떤 서비스인가요">
      <div className="flex flex-wrap gap-[40px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[20px]">
          <p data-reveal className="text-[22px] leading-[1.7] font-medium">
            {lead}
          </p>
          <div className="flex flex-col gap-[12px]">
            {flows.map(({ label, steps }) => (
              <div
                key={steps.join()}
                data-reveal
                className="flex items-center gap-[14px] max-md:flex-col max-md:items-start max-md:gap-[8px]"
              >
                {label && (
                  <span className="flex-[0_0_36px] text-[13px] font-semibold text-muted max-md:flex-none">{label}</span>
                )}
                <ol className="flex flex-wrap items-center gap-[8px] text-[15px]">
                  {steps.map((step, i) => (
                    <li key={step} className="contents">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-muted">
                          →
                        </span>
                      )}
                      <span className="rounded-full border border-line bg-surface px-[14px] py-[8px]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            {flowNote && (
              <p data-reveal className="text-[14px] text-muted">
                {flowNote}
              </p>
            )}
          </div>
          <dl
            data-reveal
            className="grid grid-cols-[140px_minmax(0,1fr)] gap-x-[20px] gap-y-[14px] text-[15px] leading-[1.7] max-md:grid-cols-1 max-md:gap-y-[4px]"
          >
            {points.map(({ term, desc }) => (
              <div key={term} className="contents">
                <dt className="text-muted">{term}</dt>
                <dd className="text-sub max-md:mb-[12px]">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl
          data-reveal
          className="glow grid flex-[0_1_390px] grid-cols-[64px_minmax(0,1fr)] gap-x-[16px] gap-y-[14px] self-start rounded-[8px] border border-line bg-surface p-[24px] text-[14px] leading-[1.6]"
        >
          {info.map(({ term, lines }) => (
            <div key={term} className="contents">
              <dt className="text-muted">{term}</dt>
              <dd>
                {lines.map((line) => (
                  <span key={line} className="block">
                    <RichText text={line} />
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </DetailSection>
  );
}
