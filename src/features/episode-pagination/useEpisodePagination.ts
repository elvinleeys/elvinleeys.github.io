"use client";

import { useState } from "react";
import { moreLabel, nextShown, PER_PAGE } from "./paginate";

/** 에피소드를 5화씩 펼친다. label이 null이면 버튼을 그리지 않는다 */
export function useEpisodePagination(total: number) {
  const [shown, setShown] = useState(PER_PAGE);
  return {
    shown,
    expanded: shown >= total,
    label: moreLabel(shown, total),
    toggle: () => setShown(nextShown(shown, total)),
  };
}
