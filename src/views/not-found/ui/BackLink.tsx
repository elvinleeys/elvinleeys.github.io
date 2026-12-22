"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

/** 직전 페이지로 간다. 새 탭에서 바로 열어 돌아갈 곳이 없으면 메인으로 간다 */
export function BackLink({ className, children }: { className: string; children: ReactNode }) {
  const goBack = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (history.length < 2) return;
    e.preventDefault();
    history.back();
  };
  return (
    <Link href="/" onClick={goBack} className={className}>
      {children}
    </Link>
  );
}
