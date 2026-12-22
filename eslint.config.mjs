import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

// 위에서 아래로만 import할 수 있다 (FSD)
const layers = ["app", "views", "widgets", "features", "entities", "shared"];

const fsd = layers.map((layer, i) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            // shared는 슬라이스가 없으므로 안에서 서로 가져올 수 있다
            group: layers.slice(0, layer === "shared" ? i : i + 1).map((l) => `@/${l}/**`),
            message: "FSD: 아래 층만 import할 수 있습니다. 같은 슬라이스 안에서는 상대 경로를 쓰세요.",
          },
          {
            group: layers.slice(1, 5).map((l) => `@/${l}/*/**`),
            message: "FSD: 슬라이스는 index.ts(public API)로만 가져오세요.",
          },
        ],
      },
    ],
  },
}));

const config = [
  ...next,
  ...ts,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='style'] Property:not([key.value=/^--/])",
          message: "style 속성에는 CSS 변수(--이름)만 넘길 수 있습니다.",
        },
        {
          selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > :not(ObjectExpression)",
          message: "style 속성에는 CSS 변수만 담은 객체를 직접 쓰세요.",
        },
      ],
    },
  },
  ...fsd,
];

export default config;
