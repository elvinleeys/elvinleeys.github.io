"use client";

import { useRef, type RefObject } from "react";
import type { Screen } from "@/entities/project";
import { Icon } from "@/shared/ui/Icon";

const BUTTON =
  "absolute flex size-[48px] items-center justify-center rounded-full bg-white/8 text-ink transition-colors duration-200 before:absolute before:-inset-[4px] enabled:hover:bg-white/16 disabled:opacity-30 max-md:size-[36px]";
const SIDE = `${BUTTON} top-1/2 -mt-[24px] max-md:top-auto max-md:bottom-[24px] max-md:mt-0`;

/** 화면 이미지를 크게 보는 창. 배경은 밝은 톤에서도 어둡다. Esc 닫기와 초점 가두기는 dialog 기본 기능을 쓴다 */
export function Lightbox({
  ref,
  screens,
  index,
  onIndexChange,
  wide,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  screens: Screen[];
  index: number;
  onIndexChange: (index: number) => void;
  wide: boolean;
}) {
  const startX = useRef<number | null>(null);
  const { image, alt, title, desc } = screens[index];
  const show = (i: number) => onIndexChange(Math.max(0, Math.min(screens.length - 1, i)));

  return (
    <dialog
      ref={ref}
      data-theme="dark"
      aria-label="화면 크게 보기"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
      }}
      onPointerDown={(e) => (startX.current = e.pointerType === "mouse" ? null : e.clientX)}
      onPointerUp={(e) => {
        const dx = startX.current === null ? 0 : e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none touch-pinch-zoom items-center justify-center overscroll-contain bg-transparent px-[72px] pt-[64px] pb-[88px] text-ink opacity-0 transition-[opacity,display,overlay] transition-discrete duration-250 backdrop:bg-hero-bg/90 backdrop:opacity-0 backdrop:backdrop-blur-[6px] backdrop:transition-opacity backdrop:duration-250 open:flex open:opacity-100 open:backdrop:opacity-100 max-md:px-[12px] max-md:pb-[96px] starting:open:opacity-0 starting:open:backdrop:opacity-0"
    >
      <figure className="pointer-events-none flex max-h-full flex-col items-center gap-[14px]">
        {/* 원본 비율 그대로 보여 주려고 next/image 대신 img를 쓴다 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={alt}
          loading="lazy"
          draggable={false}
          className={`block h-auto max-h-[calc(100vh-200px)] w-auto rounded-[12px] shadow-[0_30px_80px_rgb(0_0_0/.6)] select-none max-md:max-h-[calc(100vh-220px)] ${wide ? "max-w-[min(88vw,1100px)] max-md:max-w-[94vw]" : "max-w-[min(86vw,460px)] max-md:max-w-[92vw]"}`}
        />
        <figcaption aria-live="polite" className="flex flex-col items-center gap-[4px] text-center">
          <span className="font-mono text-[12px] text-accent">
            {`SCREEN ${String(index + 1).padStart(2, "0")}  ·  ${index + 1} / ${screens.length}`}
          </span>
          <strong className="text-[17px]">{title}</strong>
          <span className="max-w-[420px] text-[13px] text-muted">{desc}</span>
        </figcaption>
      </figure>
      <button
        type="button"
        aria-label="닫기"
        onClick={() => ref.current?.close()}
        className={`${BUTTON} top-[16px] right-[16px] max-md:top-[14px] max-md:right-[12px]`}
      >
        <Icon name="close" size={22} strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label="이전 화면"
        disabled={index === 0}
        onClick={() => show(index - 1)}
        className={`${SIDE} left-[16px] max-md:left-[calc(50%-46px)]`}
      >
        <Icon name="chevron" size={22} className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="다음 화면"
        disabled={index === screens.length - 1}
        onClick={() => show(index + 1)}
        className={`${SIDE} right-[16px] max-md:right-[calc(50%-46px)]`}
      >
        <Icon name="chevron" size={22} />
      </button>
    </dialog>
  );
}
