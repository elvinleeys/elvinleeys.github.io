const ROW = "grid grid-cols-[26%_1fr_1fr] gap-[16px]";

export function CompareTable({
  title,
  columns = ["항목", "개선 전", "개선 후"],
  rows,
}: {
  title: string;
  columns?: [string, string, string];
  rows: [string, string, string][];
}) {
  // 좁은 화면에서는 한 줄씩 쌓고, 제목 줄 대신 값 앞에 이름을 붙인다
  const inlineLabel = (label: string) => (
    <span aria-hidden="true" className="mr-[6px] text-[12px] text-muted md:hidden">
      {label}
    </span>
  );
  return (
    <div role="table" aria-label={title}>
      <div role="row" className={`${ROW} border-b border-line pb-[10px] text-[13px] text-muted max-md:sr-only`}>
        {columns.map((column) => (
          <span key={column} role="columnheader">
            {column}
          </span>
        ))}
      </div>
      {rows.map(([item, before, after]) => (
        <div
          key={item}
          role="row"
          className={`${ROW} border-line py-[12px] text-[15px] leading-[1.6] not-last:border-b max-md:grid-cols-1 max-md:gap-[4px]`}
        >
          <span role="rowheader" className="font-semibold">
            {item}
          </span>
          <span role="cell" className="text-muted">
            {inlineLabel(columns[1])}
            {before}
          </span>
          <span role="cell">
            {inlineLabel(columns[2])}
            {after}
          </span>
        </div>
      ))}
    </div>
  );
}
