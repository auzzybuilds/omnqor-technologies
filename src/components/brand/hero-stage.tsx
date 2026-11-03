"use client";

import { useEffect, useRef } from "react";
import { OmnqorMark } from "@/components/brand/logo";

const NODES = [
  { id: "network", label: "Network", x: "14%", y: "18%" },
  { id: "labs", label: "Labs", x: "84%", y: "16%" },
  { id: "systems", label: "Systems", x: "86%", y: "78%" },
  { id: "ventures", label: "Ventures", x: "12%", y: "80%" },
] as const;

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
      className="omnqor-hero-stage relative h-full min-h-[480px] w-full overflow-hidden lg:min-h-[600px]"
      style={
        {
          "--hx": "58%",
          "--hy": "42%",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="omnqor-hero-stage-glow pointer-events-none absolute inset-0" />
      <div className="omnqor-circuit-mesh pointer-events-none absolute inset-0 opacity-80" />

      {/* Concentric rings — CSS so aspect stays circular */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] max-h-[520px] w-[78%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
      <div className="omnqor-ring-breathe pointer-events-none absolute left-1/2 top-1/2 h-[58%] max-h-[390px] w-[58%] max-w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-omnqor-accent/25" />
      <div className="omnqor-ring-spin pointer-events-none absolute left-1/2 top-1/2 h-[68%] max-h-[460px] w-[68%] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-omnqor-accent/30" />

      {/* Connection rays */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ray" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,122,255,0.05)" />
            <stop offset="50%" stopColor="rgba(0,122,255,0.55)" />
            <stop offset="100%" stopColor="rgba(0,122,255,0.1)" />
          </linearGradient>
        </defs>
        <line x1="50%" y1="50%" x2="14%" y2="18%" stroke="url(#ray)" strokeWidth="1" className="omnqor-link-draw" />
        <line x1="50%" y1="50%" x2="84%" y2="16%" stroke="url(#ray)" strokeWidth="1" className="omnqor-link-draw" />
        <line x1="50%" y1="50%" x2="86%" y2="78%" stroke="url(#ray)" strokeWidth="1" className="omnqor-link-draw" />
        <line x1="50%" y1="50%" x2="12%" y2="80%" stroke="url(#ray)" strokeWidth="1" className="omnqor-link-draw" />
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <div className="omnqor-core-halo relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52 lg:h-60 lg:w-60">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.42),transparent_68%)] blur-2xl" />
          <OmnqorMark
            size={220}
            className="relative h-[82%] w-[82%] drop-shadow-[0_0_48px_rgba(0,122,255,0.45)]"
          />
        </div>
        <p className="font-display mt-4 text-[0.7rem] font-semibold tracking-[0.42em] text-omnqor-silver sm:text-xs">
          OMNQOR
        </p>
        <p className="mt-2 font-mono text-[0.58rem] tracking-[0.28em] text-omnqor-accent">
          CORE ONLINE
        </p>
      </div>

      {NODES.map((node, index) => (
        <div
          key={node.id}
          className="omnqor-node absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: node.x,
            top: node.y,
            animationDelay: `${index * 0.35}s`,
          }}
        >
          <div className="rounded-sm border border-white/15 bg-black/75 px-2.5 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-3 sm:py-2">
            <p className="font-mono text-[0.55rem] text-omnqor-accent">0{index + 1}</p>
            <p className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-omnqor-silver sm:text-[0.72rem]">
              {node.label.toUpperCase()}
            </p>
          </div>
        </div>
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--omnqor-bg)] to-transparent lg:hidden" />
    </div>
  );
}
