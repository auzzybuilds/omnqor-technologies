import Link from "next/link";
import { ecosystemPillars } from "@/lib/brand";
import { Badge } from "@/components/ui/badge";

export function EcosystemPanel() {
  return (
    <div className="relative overflow-hidden border border-white/[0.08] bg-[linear-gradient(165deg,rgba(16,16,20,0.9),rgba(0,0,0,0.92))]">
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-omnqor-accent/10 blur-3xl" />
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-white/[0.08] p-8 sm:p-10 lg:border-b-0 lg:border-r">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
            Ecosystem map
          </p>
          <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            People. Research.
            <span className="block text-omnqor-muted">Products. Ventures.</span>
          </h3>
          <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-omnqor-muted sm:text-base">
            Four pillars under one company—designed to move talent and ideas
            from connection to construction to launch.
          </p>
          <div className="mt-8 hidden aspect-square max-w-[280px] lg:block">
            <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
              <circle cx="160" cy="160" r="42" fill="none" stroke="#007AFF" strokeWidth="1.5" />
              <circle cx="160" cy="160" r="8" fill="#007AFF" />
              <text x="160" y="164" textAnchor="middle" fill="#E8EAED" fontSize="9" letterSpacing="1.5">
                CORE
              </text>
              {[
                { x: 160, y: 48, label: "NETWORK" },
                { x: 272, y: 160, label: "LABS" },
                { x: 160, y: 272, label: "VENTURES" },
                { x: 48, y: 160, label: "SYSTEMS" },
              ].map((node) => (
                <g key={node.label}>
                  <line
                    x1="160"
                    y1="160"
                    x2={node.x}
                    y2={node.y}
                    stroke="rgba(232,234,237,0.25)"
                    strokeWidth="1"
                  />
                  <circle cx={node.x} cy={node.y} r="22" fill="#0A0A0C" stroke="#E8EAED" strokeWidth="1" />
                  <text
                    x={node.x}
                    y={node.y + 3}
                    textAnchor="middle"
                    fill="#9B9FA8"
                    fontSize="6.5"
                    letterSpacing="1"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div>
          {ecosystemPillars.map((pillar, index) => (
            <Link
              key={pillar.id}
              href={`/ecosystem#${pillar.id}`}
              className="group flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-6 transition-colors last:border-b-0 hover:bg-white/[0.025] sm:px-8"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.65rem] text-omnqor-accent">
                    0{index + 1}
                  </span>
                  <h4 className="font-display text-lg font-semibold tracking-tight">
                    {pillar.name}
                  </h4>
                </div>
                <p className="mt-2 text-sm font-light leading-relaxed text-omnqor-muted">
                  {pillar.summary}
                </p>
              </div>
              <Badge tone="accent" className="mt-1 shrink-0">
                {pillar.status}
              </Badge>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
