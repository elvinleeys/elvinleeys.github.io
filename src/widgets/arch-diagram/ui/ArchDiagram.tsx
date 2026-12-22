import type { Architecture, DiagramIcon } from "@/entities/project";
import { diagramIcons } from "./diagramIcons";

const tones = {
  main: { stroke: "stroke-accent", fill: "fill-accent", width: 2 },
  sub: { stroke: "stroke-diagram-line", fill: "fill-diagram-line", width: 1.5 },
  team: { stroke: "stroke-team", fill: "fill-team", width: 1.5 },
};

// 글자 수로 어림한 너비 (13px 기준: 한글 13.4, 영문과 숫자 7.8)
const labelWidth = (text: string) => [...text].reduce((w, ch) => w + (ch.charCodeAt(0) > 127 ? 13.4 : 7.8), 14);

function Glyph({
  name,
  x,
  y,
  scale,
  width,
  className,
}: {
  name: DiagramIcon;
  x: number;
  y: number;
  scale: number;
  width: number;
  className: string;
}) {
  return (
    <g
      transform={`translate(${x},${y}) scale(${scale})`}
      fill="none"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {diagramIcons[name]}
    </g>
  );
}

export function ArchDiagram({ architecture }: { architecture: Architecture }) {
  const { title, width, height, teamLabel, groups, nodes, edges, labels } = architecture;
  const legendEnd = width - (teamLabel ? 114.5 : 0);
  const legend = [
    { text: "선택·비동기", x: legendEnd - 77, tone: tones.sub, dash: "4 4" },
    { text: "보조 흐름", x: legendEnd - 191.5, tone: tones.sub },
    { text: "주요 흐름", x: legendEnd - 306, tone: tones.main },
  ];

  return (
    <figure className="flex flex-col gap-[10px]">
      {/* 좁은 화면에서는 키보드로도 가로 스크롤할 수 있게 초점을 받는다 */}
      <div tabIndex={0} role="group" aria-label="시스템 구성도" className="overflow-x-auto rounded-[16px]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${title} 시스템 아키텍처`}
          className="block h-auto w-full max-md:w-[920px] max-md:max-w-none"
        >
          <defs>
            {Object.entries(tones).map(([name, { fill }]) => (
              <marker
                key={name}
                id={`arrow-${name}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 1L9 5L0 9z" className={fill} />
              </marker>
            ))}
          </defs>

          <rect x="0.5" y="0.5" width={width - 1} height={height - 1} rx="16" className="fill-surface stroke-line" />
          <text x="28" y="40" fontSize="13" fontWeight="700" letterSpacing="1.5" className="fill-accent">
            SYSTEM ARCHITECTURE
          </text>
          <text x="28" y="64" fontSize="20" fontWeight="700" className="fill-ink">
            {title}
          </text>

          {teamLabel && (
            <>
              <text x={width - 64.5} y="48" fontSize="12" className="fill-muted">
                {teamLabel}
              </text>
              <rect
                x={width - 98.5}
                y="37"
                width="26"
                height="14"
                rx="4"
                strokeDasharray="3 3"
                className="fill-team/12 stroke-team"
              />
            </>
          )}
          {legend.map(({ text, x, tone, dash }) => (
            <g key={text}>
              <text x={x} y="48" fontSize="12" className="fill-muted">
                {text}
              </text>
              <path d={`M${x - 34} 44h26`} strokeWidth={tone.width} strokeDasharray={dash} className={tone.stroke} />
            </g>
          ))}

          {groups.map(({ x, y, width, height, icon, title, team }) => (
            <g key={title}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx="12"
                strokeDasharray="5 5"
                className={team ? "fill-team/12 stroke-team" : "fill-diagram-group stroke-border"}
              />
              <Glyph name={icon} x={x + 14} y={y + 11} scale={0.62} width={2} className="stroke-muted" />
              <text x={x + 34} y={y + 24} fontSize="12.5" fontWeight="600" className="fill-muted">
                {title}
              </text>
              {team && (
                <>
                  <rect
                    x={x + width - 90}
                    y={y + 10}
                    width="78"
                    height="20"
                    rx="10"
                    className="fill-team/12 stroke-team"
                  />
                  <text
                    x={x + width - 51}
                    y={y + 24}
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="middle"
                    className="fill-team"
                  >
                    {teamLabel}
                  </text>
                </>
              )}
            </g>
          ))}

          {edges.map(({ points, tone: kind, dashed, bothWays }) => {
            const name = kind ?? "main";
            const tone = tones[name];
            return (
              <polyline
                key={points}
                points={points}
                fill="none"
                strokeWidth={tone.width}
                strokeLinejoin="round"
                strokeDasharray={dashed ? "5 5" : undefined}
                markerEnd={`url(#arrow-${name})`}
                markerStart={bothWays ? `url(#arrow-${name})` : undefined}
                className={tone.stroke}
              />
            );
          })}

          {nodes.map(({ x, y, width, icon, title, lines, team }) => {
            const height = lines.length > 1 ? 84 : 66;
            const middle = y + height / 2;
            const titleY = y + (lines.length > 1 ? 29.5 : 29);
            return (
              <g key={`${x},${y}`}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx="10"
                  className={`fill-diagram-node ${team ? "stroke-team" : "stroke-border"}`}
                />
                <rect
                  x={x + 12}
                  y={middle - 19}
                  width="38"
                  height="38"
                  rx="9"
                  className={team ? "fill-team/12" : "fill-diagram-icon"}
                />
                <Glyph
                  name={icon}
                  x={x + 20}
                  y={middle - 11}
                  scale={0.92}
                  width={1.8}
                  className={team ? "stroke-team" : "stroke-accent"}
                />
                <text x={x + 62} y={titleY} fontSize="15.5" fontWeight="700" className="fill-ink">
                  {title}
                </text>
                {lines.map((line, i) => (
                  <text key={line} x={x + 62} y={titleY + 19 + i * 17} fontSize="13" className="fill-muted">
                    {line}
                  </text>
                ))}
                {team && (
                  <>
                    <rect
                      x={x + width - 79.5}
                      y={y - 10}
                      width="71.5"
                      height="20"
                      rx="10"
                      className="fill-surface stroke-team"
                    />
                    <text
                      x={x + width - 43.75}
                      y={y + 4}
                      fontSize="11"
                      fontWeight="700"
                      textAnchor="middle"
                      className="fill-team"
                    >
                      {teamLabel}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {labels.map(({ x, y, step, text }) => {
            const w = labelWidth(text) + (step ? 16 : 0);
            const left = x - w / 2;
            return (
              <g key={`${x},${y}`}>
                <rect x={left} y={y - 12} width={w} height="24" rx="12" className="fill-surface stroke-line" />
                {step && (
                  <>
                    <circle cx={left + 13} cy={y} r="8.5" className="fill-diagram-icon stroke-accent" />
                    <text
                      x={left + 13}
                      y={y + 4}
                      fontSize="10.5"
                      fontWeight="700"
                      textAnchor="middle"
                      className="fill-accent"
                    >
                      {step}
                    </text>
                  </>
                )}
                <text x={left + (step ? 26 : 8)} y={y + 4.5} fontSize="13" className="fill-muted">
                  {text}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="text-[13px] text-muted md:hidden">좌우로 밀어서 전체 구조를 볼 수 있어요.</figcaption>
    </figure>
  );
}
