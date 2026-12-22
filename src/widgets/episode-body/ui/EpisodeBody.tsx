import type { Block, Episode } from "@/entities/episode";
import { CompareBars } from "@/shared/ui/CompareBars";
import { CompareCard } from "@/shared/ui/CompareCard";
import { CompareTable } from "@/shared/ui/CompareTable";

const sections = [
  { key: "problem", eyebrow: "Problem", title: "문제" },
  { key: "cause", eyebrow: "Cause", title: "원인" },
  { key: "solution", eyebrow: "Solution", title: "해결 과정" },
  { key: "result", eyebrow: "Result", title: "결과" },
  { key: "learned", eyebrow: "Learned", title: "배운 점" },
] as const;

const EYEBROW = "font-medium tracking-[0.24em] text-accent uppercase max-md:text-[12px]";
const TEXT = "text-[18px] leading-[1.8] max-md:text-[16px]";

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p className={`${TEXT} text-body`}>{block}</p>;
  switch (block.type) {
    case "aside":
      return <p className={`${TEXT} text-muted`}>{block.text}</p>;
    case "note":
      return <p className="text-[15px] leading-[1.7] text-muted max-md:text-[16px]">{block.text}</p>;
    case "steps":
      return (
        <ol className={`${TEXT} flex list-decimal flex-col gap-[10px] pl-[22px] text-body`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "code":
      return (
        <pre className="overflow-x-auto rounded-[8px] border border-line bg-surface-2 px-[24px] py-[20px] font-mono text-[14px] leading-[1.8] whitespace-pre-wrap text-muted">
          {block.code}
        </pre>
      );
    case "table":
      return (
        <CompareCard title={block.title}>
          <CompareTable title={block.title} columns={block.columns} rows={block.rows} />
        </CompareCard>
      );
    case "bars":
      return (
        <CompareCard title={block.title}>
          <CompareBars groups={block.groups} />
        </CompareCard>
      );
    case "checks":
      return (
        <CompareCard title={block.title}>
          <ul className="flex flex-col gap-[12px] text-[15px] leading-[1.7]">
            {block.items.map((item) => (
              <li key={item} className="flex gap-[12px]">
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </CompareCard>
      );
  }
}

export function EpisodeBody({ episode, no }: { episode: Episode; no: number }) {
  return (
    <>
      <div className="flex flex-col gap-[14px]">
        <span className={`text-[14px] ${EYEBROW}`}>Episode {String(no).padStart(2, "0")}</span>
        <h1 className="text-[40px] leading-[1.3] font-bold tracking-[-0.02em] max-md:text-[28px]">{episode.title}</h1>
        <div className="flex flex-wrap gap-[6px]">
          {episode.tags.map((tag) => (
            <span key={tag} className="rounded-[6px] bg-chip px-[9px] py-[4px] text-[12px] leading-[1.3] text-sub">
              {tag}
            </span>
          ))}
        </div>
      </div>
      {sections.map(({ key, eyebrow, title }) => (
        <section
          key={key}
          id={key}
          tabIndex={-1}
          data-reveal="solo"
          className="flex scroll-mt-[150px] flex-col gap-[16px] outline-none"
        >
          <div className="flex flex-col gap-[6px]">
            <span className={`text-[13px] ${EYEBROW}`}>{eyebrow}</span>
            <h2 className="text-[26px] leading-[1.3] font-bold tracking-[-0.02em] max-md:text-[22px]">{title}</h2>
          </div>
          {episode[key].map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
        </section>
      ))}
    </>
  );
}
