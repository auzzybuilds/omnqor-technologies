"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ecosystemPillars } from "@/lib/brand";

const STREAM = [
  { t: "00:00:12", msg: "boot · omnqor.core" },
  { t: "00:00:18", msg: "link · network module — designing" },
  { t: "00:00:24", msg: "spin · labs research lane" },
  { t: "00:00:31", msg: "queue · systems product backlog" },
  { t: "00:00:37", msg: "plan · ventures pathway" },
  { t: "00:00:44", msg: "sync · talent ↔ technology ↔ ideas" },
];

export function SystemConsole() {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const reducedId = window.setTimeout(() => setVisible(STREAM.length), 0);
      return () => window.clearTimeout(reducedId);
    }
    const id = window.setInterval(() => {
      setVisible((n) => (n >= STREAM.length ? 1 : n + 1));
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="omnqor-console relative overflow-hidden border border-white/[0.1] bg-[#050507]">
      <div className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-omnqor-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-white/[0.04] blur-3xl" />

      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-omnqor-accent shadow-[0_0_10px_rgba(0,122,255,0.9)]" />
          <p className="font-mono text-[0.65rem] tracking-[0.18em] text-omnqor-subtle">
            OMNQOR // CORE CONSOLE
          </p>
        </div>
        <p className="font-mono text-[0.6rem] tracking-wider text-omnqor-accent">
          LIVE · BUILDING
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="border-b border-white/[0.08] p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
            Operating model
          </p>
          <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            One company.
            <span className="mt-1 block text-omnqor-muted">Four active lanes.</span>
          </h3>
          <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-omnqor-muted">
            Network connects people. Labs pressure-tests ideas. Systems ships
            software. Ventures turns the strongest work into companies.
          </p>

          <div className="mt-7 grid gap-2 sm:grid-cols-2">
            {ecosystemPillars.map((pillar, index) => (
              <Link
                key={pillar.id}
                href={`/ecosystem#${pillar.id}`}
                className="group flex items-start gap-3 border border-white/[0.08] bg-white/[0.015] px-3.5 py-3.5 transition-colors hover:border-omnqor-accent/40 hover:bg-omnqor-accent/[0.04]"
              >
                <span className="font-mono text-[0.62rem] text-omnqor-accent pt-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold tracking-tight">
                    {pillar.name.replace("OMNQOR ", "")}
                  </p>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-omnqor-subtle">
                    {pillar.status}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="border-b border-white/[0.08] px-5 py-3">
            <p className="font-mono text-[0.62rem] tracking-[0.16em] text-omnqor-subtle">
              runtime.log
            </p>
          </div>
          <div className="flex-1 space-y-2.5 px-5 py-5 font-mono text-[0.72rem] leading-relaxed sm:px-6">
            {STREAM.slice(0, visible).map((line) => (
              <p key={line.t} className="omnqor-log-line text-omnqor-muted">
                <span className="text-omnqor-accent">{line.t}</span>
                <span className="mx-2 text-omnqor-subtle">│</span>
                {line.msg}
              </p>
            ))}
            <p className="text-omnqor-accent">
              <span className="omnqor-caret">▌</span>
            </p>
          </div>
          <div className="mt-auto grid grid-cols-3 border-t border-white/[0.08]">
            {[
              { k: "ENG", v: "Active" },
              { k: "AI", v: "Applied" },
              { k: "SHIP", v: "In progress" },
            ].map((item) => (
              <div
                key={item.k}
                className="border-r border-white/[0.08] px-3 py-3 last:border-r-0 sm:px-4"
              >
                <p className="font-mono text-[0.58rem] tracking-[0.14em] text-omnqor-subtle">
                  {item.k}
                </p>
                <p className="mt-1 text-xs text-omnqor-silver">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
