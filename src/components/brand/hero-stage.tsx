"use client";

import { useEffect, useRef } from "react";
import { OmnqorMark } from "@/components/brand/logo";

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      node.style.setProperty("--hx", `${x}%`);
      node.style.setProperty("--hy", `${y}%`);
    };

    node.addEventListener("mousemove", onMove);
    return () => node.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={stageRef}
      className="omnqor-hero-stage relative grid h-full min-h-0 w-full place-items-center overflow-hidden sm:min-h-[400px] lg:min-h-[600px]"
      style={
        {
          "--hx": "52%",
          "--hy": "46%",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="omnqor-hero-stage-glow pointer-events-none absolute inset-0" />
      <div className="omnqor-circuit-mesh pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative aspect-square h-full max-h-full w-auto max-w-full">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 200 200"
          fill="none"
        >
          <defs>
            <linearGradient id="hexEdge" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="rgba(0,122,255,0.75)" />
              <stop offset="40%" stopColor="rgba(232,234,237,0.45)" />
              <stop offset="100%" stopColor="rgba(0,122,255,0.35)" />
            </linearGradient>
            <radialGradient id="bloom" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="rgba(0,122,255,0.5)" />
              <stop offset="42%" stopColor="rgba(0,122,255,0.12)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle cx="100" cy="100" r="90" fill="url(#bloom)" />

          {/* Slow outer sweep */}
          <g
            className="omnqor-ring-spin"
            style={{ transformOrigin: "100px 100px" }}
          >
            <circle
              cx="100"
              cy="100"
              r="88"
              stroke="rgba(0,122,255,0.2)"
              strokeWidth="0.4"
              strokeDasharray="4 10 2 14"
            />
            <circle cx="100" cy="12" r="1.4" fill="#007AFF" filter="url(#glow)" />
            <circle cx="178" cy="145" r="1.1" fill="rgba(232,234,237,0.8)" />
            <circle cx="22" cy="145" r="1.1" fill="rgba(232,234,237,0.65)" />
          </g>

          {/* Nested hex shells */}
          <path
            d="M100 14 L176 57 V143 L100 186 L24 143 V57 Z"
            stroke="url(#hexEdge)"
            strokeWidth="1.05"
            filter="url(#glow)"
            className="omnqor-ring-breathe"
            style={{ transformOrigin: "100px 100px" }}
          />
          <path
            d="M100 28 L164 65 V135 L100 172 L36 135 V65 Z"
            stroke="rgba(232,234,237,0.16)"
            strokeWidth="0.65"
          />
          <path
            d="M100 44 L150 73 V127 L100 156 L50 127 V73 Z"
            stroke="rgba(0,122,255,0.28)"
            strokeWidth="0.55"
          />

          {/* Inner dashed ring */}
          <circle
            cx="100"
            cy="100"
            r="40"
            stroke="rgba(0,122,255,0.4)"
            strokeWidth="0.5"
            strokeDasharray="1.8 2.6"
            className="omnqor-ring-spin"
            style={{ transformOrigin: "100px 100px", animationDuration: "48s" }}
          />

          {/* Vertex accents on outer hex */}
          {[
            [100, 14],
            [176, 57],
            [176, 143],
            [100, 186],
            [24, 143],
            [24, 57],
          ].map(([x, y], i) => (
            <circle
              key={`v-${i}`}
              cx={x}
              cy={y}
              r={i % 2 === 0 ? 1.6 : 1.2}
              fill={i % 2 === 0 ? "#007AFF" : "rgba(232,234,237,0.7)"}
              className="omnqor-hex-pulse"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}

          {/* Fine circuit ticks */}
          <g stroke="rgba(0,122,255,0.35)" strokeWidth="0.45">
            <path d="M100 44 V34" />
            <path d="M150 73 L158 68" />
            <path d="M150 127 L158 132" />
            <path d="M100 156 V166" />
            <path d="M50 127 L42 132" />
            <path d="M50 73 L42 68" />
          </g>
        </svg>

        <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="relative flex h-[46%] w-[46%] min-h-[6rem] min-w-[6rem] items-center justify-center sm:min-h-[8.5rem] sm:min-w-[8.5rem] lg:min-h-[10.5rem] lg:min-w-[10.5rem]">
            <div className="absolute inset-[-28%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.45),transparent_68%)] blur-2xl" />
            <OmnqorMark
              size={220}
              className="relative h-full w-full drop-shadow-[0_0_48px_rgba(0,122,255,0.55)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
