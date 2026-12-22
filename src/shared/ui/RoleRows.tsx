const TAG = "rounded-[6px] px-[8px] py-[3px] text-[12px] leading-[normal] font-semibold";
const MINE = <span className={`${TAG} bg-accent-soft text-accent-text`}>나</span>;
const AI = <span className={`${TAG} bg-toggle text-sub`}>AI</span>;
const ROW =
  "grid grid-cols-[20%_55%_25%] border-line not-last:border-b max-md:grid-cols-1 max-md:overflow-hidden max-md:rounded-[12px] max-md:border max-md:border-border";
const HEAD = "flex items-center gap-[8px] bg-table-head px-[22px] py-[13px] text-[13px] text-muted";
const CELL = "px-[22px] py-[17px] leading-[1.6] max-md:py-[12px]";

export type RoleRow = { feature: string; point: string; mine: string; ai: string };

/** 내가 한 일과 AI가 한 일을 나란히 보여 주는 표. 모바일에서는 기능마다 카드로 쌓인다 */
export function RoleRows({
  rows,
  columns = ["내가 한 일", "AI가 한 일"],
}: {
  rows: RoleRow[];
  columns?: [mine: string, ai: string];
}) {
  return (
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
  );
}
