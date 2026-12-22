"use client";

import { amoebaShapes } from "../lib/amoebaShapes";

const EASE = ".45 0 .55 1";
const INK = "var(--amoeba-ink)";

function Eye({ x }: { x: number }) {
  return (
    <g className="origin-center animate-amoeba-blink [transform-box:fill-box]">
      <ellipse cx={x} cy="98" rx="16.5" ry="18.5" fill="white" />
      <g className="animate-amoeba-look">
        <circle cx={x + 2} cy="101" r="10.5" fill={INK} />
        <circle cx={x + 5} cy="96" r="3.2" fill="white" />
        <circle cx={x - 1} cy="105" r="1.5" fill="white" fillOpacity=".8" />
      </g>
    </g>
  );
}

/** 404의 0 자리에 있는 아메바 */
export function Amoeba({ className }: { className?: string }) {
  return (
    <svg
      // CSS로 멈출 수 없는 몸통 모양 변화는 동작 줄이기 설정에서 직접 멈춘다
      ref={(svg) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) svg?.pauseAnimations();
      }}
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="amoeba-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--amoeba-top)" />
          <stop offset="1" stopColor="var(--amoeba-bottom)" />
        </linearGradient>
        <filter id="amoeba-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="var(--amoeba-bottom)">
        <circle cx="34" cy="172" r="6" className="animate-amoeba-drop" />
        <circle cx="170" cy="166" r="4.5" className="animate-amoeba-drop [animation-delay:-1.3s]" />
      </g>
      <g className="origin-[100px_170px] animate-amoeba-squish">
        <path
          d={amoebaShapes[0]}
          fill="url(#amoeba-body)"
          stroke="var(--amoeba-line)"
          strokeWidth="2"
          filter="url(#amoeba-glow)"
        >
          <animate
            attributeName="d"
            dur="6.4s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;.25;.5;.75;1"
            keySplines={[EASE, EASE, EASE, EASE].join(";")}
            values={[...amoebaShapes, amoebaShapes[0]].join(";")}
          />
        </path>
        <g fill="white">
          <circle cx="138" cy="140" r="7" fillOpacity=".28" />
          <circle cx="56" cy="138" r="5" fillOpacity=".3" />
          <circle cx="140" cy="70" r="4" fillOpacity=".32" />
          <circle cx="62" cy="70" r="3" fillOpacity=".3" />
        </g>
        <g fill="var(--amoeba-cheek)" fillOpacity=".55">
          <ellipse cx="66" cy="122" rx="9" ry="5" />
          <ellipse cx="134" cy="122" rx="9" ry="5" />
        </g>
        <Eye x={80} />
        <Eye x={120} />
        <path
          d="M93 122q7 7 14 0"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="origin-center animate-amoeba-mouth [transform-box:fill-box]"
        />
      </g>
    </svg>
  );
}
