type Bar = { label: string; value: string; percent: number; before?: boolean };

export function CompareBars({ groups }: { groups: { title?: string; bars: Bar[] }[] }) {
  return (
    <div className="flex flex-col gap-[20px]">
      {groups.map(({ title, bars }, i) => (
        <div key={title ?? i} className="flex flex-col gap-[8px]">
          {title && <h4 className="text-[15px] font-semibold">{title}</h4>}
          {bars.map(({ label, value, percent, before }) => (
            <div key={label} className="flex items-center gap-[16px] text-[14px]">
              <span className="w-[56px] shrink-0 text-[13px] text-muted max-md:w-auto">{label}</span>
              {/* 뒤에 값이 들어갈 자리를 남기려고 가장 긴 막대를 60%로 그린다 */}
              <span
                style={{ "--w": percent }}
                className={`h-[14px] w-[calc(var(--w)*0.6%)] min-w-[3px] shrink-0 rounded-[2px] ${before ? "bg-bar-before" : "bg-accent"}`}
              />
              <span className={`tabular-nums ${before ? "" : "text-accent"}`}>{value}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
