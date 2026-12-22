"use client";

import { useEffect, useRef } from "react";

const HOVER_DELAY = 700;

/** 가장 가까운 링크에 마우스를 올리거나 포커스하면 영상의 정해진 구간을 재생한다. 그 전에는 영상을 내려받지 않는다. */
export function PreviewVideo({ src, start, length }: { src: string; start: number; length: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest("a");
    if (!video || !card) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
      return;

    let timer: ReturnType<typeof setTimeout>;
    let active = false;
    const rewind = () => {
      if (video.currentTime < start - 0.5 || video.currentTime > start + length) video.currentTime = start;
    };
    const play = async () => {
      if (!active) return;
      rewind();
      try {
        await video.play();
        if (active) card.dataset.playing = "";
        else video.pause();
      } catch {
        // 자동 재생이 막히면 대표 이미지를 그대로 보여 준다
      }
    };
    const enter = () => {
      active = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (card.closest("[data-dragging]")) return;
        if (!video.getAttribute("src")) {
          video.preload = "auto"; // "none"이면 src를 넣어도 내려받지 않는다
          video.src = src;
        }
        if (video.readyState >= HTMLMediaElement.HAVE_METADATA) play();
        else video.addEventListener("loadedmetadata", play, { once: true });
      }, HOVER_DELAY);
    };
    const leave = () => {
      active = false;
      clearTimeout(timer);
      delete card.dataset.playing;
      video.pause();
    };

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    card.addEventListener("focus", enter);
    card.addEventListener("blur", leave);
    video.addEventListener("timeupdate", rewind);
    return () => {
      leave();
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
      card.removeEventListener("focus", enter);
      card.removeEventListener("blur", leave);
      video.removeEventListener("timeupdate", rewind);
    };
  }, [src, start, length]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 size-full bg-black object-cover opacity-0 transition-opacity duration-[450ms] group-data-playing:opacity-100"
    />
  );
}
