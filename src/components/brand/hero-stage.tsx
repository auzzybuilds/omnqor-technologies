"use client";

import { useEffect, useRef } from "react";
import { OmnqorMark } from "@/components/brand/logo";

/** CSS/SVG fallback when WebGL is unavailable or reduced motion is preferred. */
export function HeroStageFallback() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        node.style.setProperty("--px", `${nx * 18}px`);
        node.style.setProperty("--py", `${ny * 12}px`);
      });
    };

    node.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="omnqor-hero-stage relative grid h-full min-h-0 w-full place-items-center overflow-hidden"
      style={{ "--px": "0px", "--py": "0px" } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="omnqor-hero-stage-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,122,255,0.16),transparent_58%)]" />
      <div
        className="relative aspect-square h-full max-h-full w-auto max-w-full"
        style={{ transform: "translate3d(var(--px), var(--py), 0)" }}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="bloomFallback" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,122,255,0.5)" />
              <stop offset="55%" stopColor="rgba(0,122,255,0.08)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <linearGradient id="rimFallback" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a8cff" />
              <stop offset="50%" stopColor="rgba(232,234,237,0.7)" />
              <stop offset="100%" stopColor="#007aff" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="82" fill="url(#bloomFallback)" />
          <path
            d="M100 22 L168 61 V139 L100 178 L32 139 V61 Z"
            stroke="url(#rimFallback)"
            strokeWidth="1.1"
            className="omnqor-aperture-pulse"
            style={{ transformOrigin: "100px 100px" }}
          />
          <path
            d="M100 40 L152 70 V130 L100 160 L48 130 V70 Z"
            stroke="rgba(232,234,237,0.22)"
            strokeWidth="0.7"
          />
          <path
            d="M100 56 L138 78 V122 L100 144 L62 122 V78 Z"
            stroke="rgba(0,122,255,0.35)"
            strokeWidth="0.55"
          />
          <circle
            cx="100"
            cy="100"
            r="52"
            stroke="rgba(0,122,255,0.3)"
            strokeWidth="0.45"
            strokeDasharray="1.6 3"
            className="omnqor-ring-spin"
            style={{ transformOrigin: "100px 100px" }}
          />
        </svg>
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center sm:h-40 sm:w-40">
            <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.45),transparent_68%)] blur-2xl" />
            <OmnqorMark size={220} className="relative h-[90%] w-[90%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export const HeroStage = HeroStageFallback;
