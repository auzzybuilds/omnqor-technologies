"use client";

import { useEffect, useRef } from "react";
import { OmnqorMark } from "@/components/brand/logo";

/**
 * Core Aperture — perspective hex tunnel with a suspended brand mark.
 * Built as layered SVG depth + parallax, not a labeled diagram.
 */
export function HeroStage() {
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
        node.style.setProperty("--hx", `${50 + nx * 18}%`);
        node.style.setProperty("--hy", `${46 + ny * 14}%`);
        node.style.setProperty("--px", `${nx * 14}px`);
        node.style.setProperty("--py", `${ny * 10}px`);
        node.style.setProperty("--px2", `${nx * 28}px`);
        node.style.setProperty("--py2", `${ny * 18}px`);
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
      className="omnqor-hero-stage relative grid h-full min-h-0 w-full place-items-center overflow-hidden sm:min-h-[400px] lg:min-h-[600px]"
      style={
        {
          "--hx": "52%",
          "--hy": "46%",
          "--px": "0px",
          "--py": "0px",
          "--px2": "0px",
          "--py2": "0px",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="omnqor-hero-stage-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,122,255,0.14),transparent_58%)]" />

      <div className="relative aspect-square h-full max-h-full w-auto max-w-full [perspective:900px]">
        {/* Far tunnel layers */}
        <div
          className="pointer-events-none absolute inset-[8%] preserve-3d"
          style={{
            transform:
              "translate3d(var(--px2), var(--py2), 0) rotateX(58deg) rotateZ(0deg)",
          }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full opacity-40">
            <defs>
              <linearGradient id="tunnelStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(0,122,255,0.55)" />
                <stop offset="100%" stopColor="rgba(232,234,237,0.12)" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3, 4].map((i) => {
              const s = 18 + i * 16;
              const o = (100 - s) / 2;
              return (
                <path
                  key={i}
                  d={`M${100} ${o} L${100 + s * 0.433} ${o + s * 0.25} V${o + s * 0.75} L${100} ${o + s} L${100 - s * 0.433} ${o + s * 0.75} V${o + s * 0.25} Z`}
                  fill="none"
                  stroke="url(#tunnelStroke)"
                  strokeWidth={0.55 - i * 0.05}
                  opacity={0.35 + i * 0.12}
                />
              );
            })}
          </svg>
        </div>

        {/* Mid geometric plane */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ transform: "translate3d(var(--px), var(--py), 0)" }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
            <defs>
              <radialGradient id="apertureBloom" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0,122,255,0.55)" />
                <stop offset="45%" stopColor="rgba(0,122,255,0.12)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <linearGradient id="rim" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#1a8cff" />
                <stop offset="50%" stopColor="rgba(232,234,237,0.65)" />
                <stop offset="100%" stopColor="#007aff" />
              </linearGradient>
              <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="1.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle cx="100" cy="100" r="78" fill="url(#apertureBloom)" />

            {/* Receding hex corridor — 2D projection that reads as depth */}
            <g className="omnqor-aperture-pulse" style={{ transformOrigin: "100px 100px" }}>
              <path
                d="M100 22 L168 61 V139 L100 178 L32 139 V61 Z"
                stroke="url(#rim)"
                strokeWidth="1.15"
                filter="url(#soft)"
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
              <path
                d="M100 70 L126 85 V115 L100 130 L74 115 V85 Z"
                stroke="rgba(0,122,255,0.2)"
                strokeWidth="0.45"
              />
            </g>

            {/* Energy filaments along corridor edges */}
            <g strokeLinecap="round" className="omnqor-filament">
              <path
                d="M100 22 L100 70"
                stroke="#007AFF"
                strokeWidth="0.9"
                strokeDasharray="3 48"
              />
              <path
                d="M168 61 L126 85"
                stroke="#007AFF"
                strokeWidth="0.75"
                strokeDasharray="2.5 40"
                style={{ animationDelay: "0.6s" }}
              />
              <path
                d="M168 139 L126 115"
                stroke="rgba(232,234,237,0.7)"
                strokeWidth="0.65"
                strokeDasharray="2 36"
                style={{ animationDelay: "1.1s" }}
              />
              <path
                d="M32 61 L74 85"
                stroke="rgba(232,234,237,0.55)"
                strokeWidth="0.65"
                strokeDasharray="2 38"
                style={{ animationDelay: "1.7s" }}
              />
            </g>

            {/* Vertex beacons */}
            {[
              [100, 22],
              [168, 61],
              [168, 139],
              [100, 178],
              [32, 139],
              [32, 61],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r="5.5"
                  fill="rgba(0,122,255,0.12)"
                  className="omnqor-hex-pulse"
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
                <circle
                  cx={x}
                  cy={y}
                  r="1.5"
                  fill={i % 2 === 0 ? "#007AFF" : "#E8EAED"}
                  filter="url(#soft)"
                />
              </g>
            ))}

            {/* Counter-rotating micro ring */}
            <circle
              cx="100"
              cy="100"
              r="52"
              stroke="rgba(0,122,255,0.28)"
              strokeWidth="0.45"
              strokeDasharray="1.5 3.2"
              className="omnqor-ring-spin"
              style={{ transformOrigin: "100px 100px", animationDuration: "52s" }}
            />
          </svg>
        </div>

        {/* Suspended mark — foreground */}
        <div
          className="absolute left-1/2 top-1/2 z-10 flex items-center justify-center"
          style={{
            transform:
              "translate(calc(-50% + (var(--px) * -0.35)), calc(-50% + (var(--py) * -0.35)))",
          }}
        >
          <div className="relative flex h-[7.25rem] w-[7.25rem] items-center justify-center sm:h-[10rem] sm:w-[10rem] lg:h-[12.5rem] lg:w-[12.5rem]">
            <div className="absolute inset-[-35%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.5),transparent_66%)] blur-2xl" />
            <div className="omnqor-mark-breathe absolute inset-[-6%] rounded-full border border-omnqor-accent/25" />
            <OmnqorMark
              size={240}
              className="relative h-[92%] w-[92%] drop-shadow-[0_0_52px_rgba(0,122,255,0.55)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
