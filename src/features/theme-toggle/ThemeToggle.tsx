"use client";

import { setTheme, useTheme } from "@/shared/lib/theme";

const Moon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor">
    <path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5 5.6 5.6 0 1 0 13.5 9.6Z" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

const Sun = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 16 16"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
  >
    <circle cx="8" cy="8" r="3" />
    <path
      d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"
      strokeLinecap="round"
    />
  </svg>
);

export function ThemeToggle() {
  const theme = useTheme();
  const label = theme === "dark" ? "밝은 톤으로 보기" : "어두운 톤으로 보기";
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={label}
      title={label}
      // before: 보이는 크기는 그대로 두고 터치 영역만 44px로 넓힌다
      className="relative inline-flex h-[32px] w-[60px] shrink-0 items-center justify-between rounded-full border border-track bg-toggle px-[9px] text-muted transition-colors duration-200 before:absolute before:-inset-[9px] hover:border-accent max-md:h-[28px] max-md:w-[52px] max-md:px-[6px]"
    >
      <Moon />
      <Sun />
      <span className="absolute top-[3px] left-[3px] flex size-[24px] items-center justify-center rounded-full bg-ink text-bg max-md:top-[2px] max-md:size-[22px] light:right-[3px] light:left-auto">
        <span className="light:hidden">
          <Moon />
        </span>
        <span className="hidden light:block">
          <Sun />
        </span>
      </span>
    </button>
  );
}
