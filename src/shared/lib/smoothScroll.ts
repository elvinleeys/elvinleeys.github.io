let raf = 0;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** 거리에 비례해 550~1100ms 동안 스크롤한다. 사용자가 휠, 터치, 키를 쓰면 바로 멈춘다. */
export function smoothScrollTo(el: HTMLElement) {
  cancelAnimationFrame(raf);
  const from = window.scrollY;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  // 등장 애니메이션으로 밀려 있는 요소도 제자리 기준으로 계산하려고 offsetTop을 더한다
  let top = 0;
  for (let n: Element | null = el; n instanceof HTMLElement; n = n.offsetParent) top += n.offsetTop;
  const to = Math.max(0, Math.min(max, top - margin));
  const distance = to - from;
  if (Math.abs(distance) < 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, to);
    return;
  }

  const duration = Math.min(1100, Math.max(550, 420 + Math.abs(distance) * 0.22));
  const start = performance.now();
  const listeners = new AbortController();
  const stop = () => {
    cancelAnimationFrame(raf);
    listeners.abort();
  };
  for (const type of ["wheel", "touchstart", "keydown"])
    window.addEventListener(type, stop, { passive: true, signal: listeners.signal });

  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + distance * ease(p));
    if (p < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  raf = requestAnimationFrame(step);
}
