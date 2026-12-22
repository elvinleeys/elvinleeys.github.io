"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

/** 이 사이트 안에서 왔으면 이전 페이지로, 주소를 직접 입력했거나 다른 사이트에서 왔으면 메인으로 간다 */
export function BackLink({ className, children }: { className: string; children: ReactNode }) {
  const goBack = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.referrer.startsWith(`${location.origin}/`) || history.length < 2) return;
    e.preventDefault();
    history.back();
  };
  return (
    <Link href="/" onClick={goBack} className={className}>
      {children}
    </Link>
  );
}
