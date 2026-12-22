import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { architectures } from "./architectures/index.ts";
import { projectDetails } from "./details/index.ts";
import { projects } from "./projects.ts";

test("slug는 겹치지 않는다", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
});

test("프로젝트는 오래된 순이다", () => {
  const dates = projects.map((p) => p.startDate);
  assert.deepEqual(dates, dates.toSorted());
});

test("이미지와 영상 파일이 public에 있다", () => {
  for (const p of projects)
    for (const path of [
      p.heroImage,
      p.heroImageMobile,
      p.video.src,
      p.video.poster,
      ...projectDetails[p.slug].screens.map((s) => s.image),
    ])
      assert.ok(existsSync(`public${path}`), `${p.slug}: ${path} 없음`);
});

test("프로젝트마다 상세 내용과 구성도가 있고, 링크가 비어 있지 않다", () => {
  for (const { slug } of projects) {
    assert.ok(architectures[slug], `${slug}: 구성도 없음`);
    for (const { label, href } of projectDetails[slug].links)
      assert.match(href, /^(https:\/\/.+|#demo)$/, `${slug}: ${label} 링크 확인`);
  }
});
