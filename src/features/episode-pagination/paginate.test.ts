import assert from "node:assert/strict";
import { test } from "node:test";
import { moreLabel, nextShown } from "./paginate.ts";

test("5화 이하면 더 보기 버튼이 없다", () => {
  assert.equal(moreLabel(5, 5), null);
  assert.equal(moreLabel(5, 3), null);
});

test("5화씩 펼치고 끝나면 접는다", () => {
  const seen = [];
  let shown = 5;
  for (let i = 0; i < 4; i++) {
    seen.push([shown, moreLabel(shown, 12)]);
    shown = nextShown(shown, 12);
  }
  assert.deepEqual(seen, [
    [5, "6~10화 더 보기"],
    [10, "11~12화 더 보기"],
    [12, "접기"],
    [5, "6~10화 더 보기"],
  ]);
  assert.equal(moreLabel(5, 6), "6화 더 보기");
});
