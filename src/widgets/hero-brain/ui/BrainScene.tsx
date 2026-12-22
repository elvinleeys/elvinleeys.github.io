"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/shared/lib/theme";

const LAYER =
  "absolute inset-0 transition-opacity duration-[800ms] max-md:inset-x-0 max-md:top-[64px] max-md:h-[360px]";

function Scene({ theme }: { theme: "dark" | "light" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest("section");
    if (!canvas || !hero) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    // 첫 화면 글자를 먼저 보여 주고, 브라우저가 한가할 때 three.js를 불러온다 (Safari는 requestIdleCallback이 없다)
    const load = async () => {
      if (cancelled) return;
      const { createBrain } = await import("../lib/createBrain");
      if (!cancelled) dispose = createBrain(canvas, hero, theme, () => setReady(true));
    };
    const timer = setTimeout(load, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      dispose?.();
    };
  }, [theme]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`${LAYER} bg-(image:--brain-poster) bg-cover bg-center max-md:bg-[72%_center] ${ready ? "opacity-0" : "opacity-100 max-md:opacity-60"}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`${LAYER} block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

export function BrainScene() {
  const theme = useTheme();
  return <Scene key={theme} theme={theme} />;
}
