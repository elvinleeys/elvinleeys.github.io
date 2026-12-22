export const PER_PAGE = 5;

/** 다음에 보일 개수. 모두 보이면 처음 개수로 접는다 */
export const nextShown = (shown: number, total: number) =>
  shown >= total ? Math.min(PER_PAGE, total) : Math.min(shown + PER_PAGE, total);

/** 더 보기 버튼 글자. 한 번에 다 보이는 양이면 버튼이 필요 없으므로 null */
export function moreLabel(shown: number, total: number) {
  if (total <= PER_PAGE) return null;
  if (shown >= total) return "접기";
  const from = shown + 1;
  const to = nextShown(shown, total);
  return from === to ? `${from}화 더 보기` : `${from}~${to}화 더 보기`;
}
