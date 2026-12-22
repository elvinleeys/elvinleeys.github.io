import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { episodes } from "./episodes.ts";

const all = Object.entries(episodes).flatMap(([slug, list]) =>
  list.map((e, i) => ({ ...e, at: `${slug} ${i + 1}화` })),
);

test("모든 구역에 내용이 있다", () => {
  for (const e of all)
    for (const key of ["problem", "cause", "solution", "result", "learned"] as const)
      assert.ok(e[key].length > 0, `${e.at}: ${key} 비어 있음`);
});

test("한 프로젝트 안에서 제목이 겹치지 않는다", () => {
  for (const [slug, list] of Object.entries(episodes))
    assert.equal(new Set(list.map((e) => e.title)).size, list.length, slug);
});

test("적어 둔 영상과 썸네일 파일이 public에 있다", () => {
  for (const e of all)
    for (const { src } of [e.video, e.thumbnail]) assert.ok(!src || existsSync(`public${src}`), `${e.at}: ${src} 없음`);
});
