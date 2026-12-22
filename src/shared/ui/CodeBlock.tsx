import { codeToTokens, createCssVariablesTheme } from "shiki";

// 색은 globals.css의 --code-token-* 변수로 정한다
const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--code-" });

const BOX =
  "overflow-x-auto rounded-[8px] border border-line bg-surface-2 px-[24px] py-[20px] font-mono text-[14px] leading-[1.8]";

/** 코드 상자. 빌드할 때 React, Express 코드의 색을 나눈다. 한 줄짜리 "[핵심 코드: …]" 안내 글은 흐린 글자로 둔다 */
export async function CodeBlock({ code }: { code: string }) {
  if (!code.includes("\n")) return <pre className={`${BOX} whitespace-pre-wrap text-muted`}>{code}</pre>;

  const { tokens } = await codeToTokens(code, { lang: "jsx", theme });
  return (
    <pre className={`${BOX} text-(--code-foreground)`}>
      <code>
        {tokens.map((line, i) => (
          <span key={i}>
            {line.map(({ content, color, offset }) => (
              <span key={offset} style={{ "--c": color }} className="text-(--c)">
                {content}
              </span>
            ))}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}
