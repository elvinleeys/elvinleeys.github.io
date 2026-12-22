import type { ReactNode } from "react";

// 선 아이콘
const line = {
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  velog: (
    <>
      <path d="M12 20h9" />
      <path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7.4 18.6a2 2 0 0 1-.9.5l-2.9.8a.5.5 0 0 1-.6-.6l.8-2.9a2 2 0 0 1 .5-.8z" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  left: <path d="M15 4.5 7.5 12l7.5 7.5" />,
  right: <path d="M9 4.5 16.5 12 9 19.5" />,
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  expand: <path d="M6 9l6 6 6-6" />,
  close: <path d="M6 6 18 18M18 6 6 18" />,
} satisfies Record<string, ReactNode>;

// 면 아이콘 (Material Symbols)
const fill = {
  award: (
    <path d="M7,21V19h4V15.9q-1.22-0.28-2.19-1.04T7.4,12.95q-1.88-0.22-3.14-1.64T3,8V7Q3,6.18 3.59,5.59T5,5H7V3H17V5h2q0.83,0 1.41,0.59Q21,6.18 21,7V8q0,1.9-1.26,3.31T16.6,12.95q-0.45,1.15-1.41,1.91Q14.23,15.63 13,15.9V19h4v2H7ZM7,10.8V7H5V8Q5,8.95 5.55,9.71Q6.1,10.48 7,10.8Zm7.13,2.33Q15,12.25 15,11V5H9v6q0,1.25 0.88,2.13T12,14t2.13-0.88ZM17,10.8q0.9-0.32 1.45-1.09T19,8V7H17v3.8ZM12,9.5Z" />
  ),
  certificate: (
    <path d="M4,22q-0.82,0-1.41-0.59T2,20V9Q2,8.17 2.59,7.59T4,7H9V4Q9,3.17 9.59,2.59T11,2h2q0.83,0 1.41,0.59T15,4V7h5q0.83,0 1.41,0.59T22,9V20q0,0.82-0.59,1.41T20,22H4Zm0-2H20V9H15q0,0.82-0.59,1.41T13,11H11q-0.82,0-1.41-0.59T9,9H4V20Zm2-2h6V17.55q0-0.43-0.24-0.79T11.1,16.2q-0.5-0.22-1.01-0.34Q9.58,15.75 9,15.75q-0.57,0-1.09,0.11Q7.4,15.98 6.9,16.2q-0.42,0.2-0.66,0.56T6,17.55V18Zm8-1.5h4V15H14v1.5Zm-3.94-1.94q0.44-0.44 0.44-1.06t-0.44-1.06T9,12T7.94,12.44T7.5,13.5t0.44,1.06T9,15t1.06-0.44ZM14,13.5h4V12H14v1.5ZM11,9h2V4H11V9Zm1,5.5Z" />
  ),
  chevron: <path d="M8.03,22L6.25,20.23L14.48,12L6.25,3.77L8.03,2l10,10l-10,10Z" />,
  arrow: (
    <path d="M12,16l4-4L12,8L10.6,9.4L12.2,11H8v2h4.2l-1.6,1.6L12,16Zm0,6q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12T17.68,6.32T12,4T6.33,6.32T4,12t2.33,5.68T12,20Zm0-8Z" />
  ),
  zoom: (
    <path d="M10 3a7 7 0 1 0 4.2 12.6l5.1 5.1 1.4-1.4-5.1-5.1A7 7 0 0 0 10 3Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm-1 2v2H7v2h2v2h2v-2h2V9h-2V7H9Z" />
  ),
  episode: (
    <path d="M10,14l6-4L10,6v8ZM2,22V4Q2,3.17 2.59,2.59T4,2H20q0.83,0 1.41,0.59T22,4V16q0,0.82-0.59,1.41T20,18H6L2,22Zm3.15-6H20V4H4V17.13L5.15,16ZM4,16V4V16Z" />
  ),
  down: <path d="M12,15.4l-6-6L7.4,8L12,12.6L16.6,8L18,9.4l-6,6Z" />,
  download: (
    <path d="M12,16L7,11L8.4,9.55l2.6,2.6V4h2v8.15l2.6-2.6L17,11l-5,5ZM6,20q-0.82,0-1.41-0.59T4,18V15H6v3H18V15h2v3q0,0.82-0.59,1.41T18,20H6Z" />
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof line | keyof typeof fill;

export function Icon({
  name,
  size,
  className,
  strokeWidth = 1.6,
}: {
  name: IconName;
  size: number;
  className?: string;
  strokeWidth?: number;
}) {
  const shared = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, className };
  if (name in fill)
    return (
      <svg {...shared} fill="currentColor">
        {fill[name as keyof typeof fill]}
      </svg>
    );
  return (
    <svg
      {...shared}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {line[name as keyof typeof line]}
    </svg>
  );
}
