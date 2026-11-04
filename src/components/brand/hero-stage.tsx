"use client";

import { useEffect, useRef } from "react";
import { OmnqorMark } from "@/components/brand/logo";

const NODES = [
  { id: "network", label: "Network", angle: -135 },
  { id: "labs", label: "Labs", angle: -45 },
  { id: "systems", label: "Systems", angle: 45 },
  { id: "ventures", label: "Ventures", angle: 135 },
] as const;

/** Orbit radius in % of the square frame (center = 50). */
const ORBIT = 38;
/** Pull labels inward from the orbit so chips never kiss the clip edge. */
const LABEL_ORBIT = 29;

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + radius * Math.cos(rad),
    y: 50 + radius * Math.sin(rad),
  };
}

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
      className="omnqor-hero-stage relative grid h-full min-h-0 w-full place-items-center overflow-hidden px-1 sm:min-h-[400px] sm:px-0 lg:min-h-[600px]"
      style={
        {
          "--hx": "55%",
          "--hy": "45%",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="omnqor-hero-stage-glow pointer-events-none absolute inset-0" />
      <div className="omnqor-circuit-mesh pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative aspect-square h-full max-h-full w-auto max-w-full">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 200 200"
          fill="none"
        >
          <defs>
            <linearGradient id="hexStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(0,122,255,0.7)" />
              <stop offset="50%" stopColor="rgba(232,234,237,0.28)" />
              <stop offset="100%" stopColor="rgba(0,122,255,0.45)" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,122,255,0.45)" />
              <stop offset="50%" stopColor="rgba(0,122,255,0.1)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle cx="100" cy="100" r="86" fill="url(#coreGlow)" />

          {/* Nested hexes — brand geometry */}
          <path
            d="M100 12 L178 56 V144 L100 188 L22 144 V56 Z"
            stroke="url(#hexStroke)"
            strokeWidth="1"
            filter="url(#softGlow)"
            className="omnqor-ring-breathe"
            style={{ transformOrigin: "100px 100px" }}
          />
          <path
            d="M100 30 L163 66 V134 L100 170 L37 134 V66 Z"
            stroke="rgba(232,234,237,0.18)"
            strokeWidth="0.7"
          />
          <path
            d="M100 48 L148 76 V124 L100 152 L52 124 V76 Z"
            stroke="rgba(0,122,255,0.22)"
            strokeWidth="0.55"
          />

          <circle
            cx="100"
            cy="100"
            r="44"
            stroke="rgba(0,122,255,0.45)"
            strokeWidth="0.55"
            strokeDasharray="2.2 2.8"
            className="omnqor-ring-spin"
            style={{ transformOrigin: "100px 100px" }}
          />
          <circle
            cx="100"
            cy="100"
            r={ORBIT * 2}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
          />

          {NODES.map((node) => {
            const tip = polar(node.angle, ORBIT);
            const mid = polar(node.angle, ORBIT * 0.55);
            return (
              <g key={node.id}>
                <line
                  x1={mid.x * 2}
                  y1={mid.y * 2}
                  x2={tip.x * 2}
                  y2={tip.y * 2}
                  stroke="rgba(0,122,255,0.55)"
                  strokeWidth="0.8"
                  className="omnqor-link-draw"
                />
                <circle
                  cx={tip.x * 2}
                  cy={tip.y * 2}
                  r="2.4"
                  fill="#007AFF"
                  filter="url(#softGlow)"
                  className="omnqor-hex-pulse"
                />
                <circle
                  cx={tip.x * 2}
                  cy={tip.y * 2}
                  r="5"
                  fill="none"
                  stroke="rgba(0,122,255,0.25)"
                  strokeWidth="0.5"
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="relative flex h-[40%] w-[40%] min-h-[5.25rem] min-w-[5.25rem] items-center justify-center sm:min-h-[7.5rem] sm:min-w-[7.5rem] lg:min-h-[9rem] lg:min-w-[9rem]">
            <div className="absolute inset-[-22%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.42),transparent_68%)] blur-xl" />
            <OmnqorMark
              size={200}
              className="relative h-full w-full drop-shadow-[0_0_40px_rgba(0,122,255,0.5)]"
            />
          </div>
          <p className="font-display mt-1 text-[0.55rem] font-semibold tracking-[0.36em] text-omnqor-silver sm:mt-2 sm:text-[0.7rem] sm:tracking-[0.42em]">
            OMNQOR
          </p>
        </div>

        {NODES.map((node, index) => {
          const point = polar(node.angle, LABEL_ORBIT);
          return (
            <div
              key={node.id}
              className="omnqor-node absolute z-20"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                animationDelay: `${index * 0.28}s`,
              }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-white/15 bg-black/90 px-1.5 py-1 shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-2.5 sm:py-1.5">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="font-mono text-[0.48rem] text-omnqor-accent sm:text-[0.55rem]">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[0.52rem] font-semibold tracking-[0.12em] text-omnqor-silver sm:text-[0.68rem] sm:tracking-[0.16em]">
                    {node.label.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
