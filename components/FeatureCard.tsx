"use client";

import { useRef } from "react";
import type { Feature } from "@/data/projects";
import { Shot } from "@/components/Shot";

// 핵심 기능 카드. 누르면 <dialog>로 큰 이미지 + (있으면) 문제/해결 과정을 보여 준다.
// <dialog>.showModal()이 포커스 가두기·Esc 닫기·배경 비활성화를 처리한다.
export function FeatureCard({ f }: { f: Feature }) {
  const ref = useRef<HTMLDialogElement>(null);
  const alt = f.alt ?? `${f.title} 화면`;
  const boxed = f.image ? "border border-line" : "";

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        className="group flex cursor-pointer flex-col gap-3.5 text-left"
      >
        <Shot
          shot={{ ...f, alt }}
          className={`aspect-[4/3] w-full rounded-2xl text-[14px] transition-shadow group-hover:shadow-lg ${boxed} ${f.fit === "object-contain" ? "p-5" : ""}`}
        />
        <span className="text-[18px] font-bold">{f.title}</span>
        <span className="text-[15px] leading-[1.6] text-body">{f.desc}</span>
        <span className="text-[14px] font-semibold text-accent">자세히 보기 →</span>
      </button>

      <dialog
        ref={ref}
        aria-label={f.title}
        // 배경(dialog 바깥 영역) 클릭 시 닫기
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto max-h-[92vh] w-[min(1100px,calc(100vw-32px))] rounded-3xl bg-white p-0 text-ink backdrop:bg-ink/60"
      >
        <div className="flex flex-col gap-8 p-8 max-[720px]:p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-[26px] font-bold">{f.title}</h3>
              <p className="m-0 text-[16px] leading-[1.6] text-body">{f.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="닫기"
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <Shot shot={{ ...f, alt, fit: "object-contain" }} className={`h-[min(64vh,640px)] w-full rounded-2xl p-5 text-[14px] ${boxed}`} />

          {f.detail && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-4">
              <Steps name="문제" color="text-bad" items={f.detail.problem} />
              <Steps name="해결 과정" color="text-accent" items={f.detail.solution} />
              {f.detail.result && (
                <div className="col-span-full flex flex-col gap-2 rounded-[14px] bg-accent-soft p-5">
                  <span className="text-[13px] font-bold text-good">결과</span>
                  <span className="text-[15px] leading-[1.6] text-sub">{f.detail.result}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

function Steps({ name, color, items }: { name: string; color: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[14px] bg-soft p-5">
      <span className={`text-[13px] font-bold ${color}`}>{name}</span>
      <ul className="m-0 flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-[1.6] text-sub">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
