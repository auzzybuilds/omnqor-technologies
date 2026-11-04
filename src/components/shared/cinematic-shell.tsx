"use client";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function CinematicPageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="omnqor-hero-atmosphere absolute inset-0" />
      <div className="omnqor-grid-bg absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-omnqor-accent/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-10%] bottom-[-20%] h-64 w-64 rounded-full bg-white/[0.03] blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 70% 40%, #000 10%, transparent 75%)",
        }}
      />
      <div className="omnqor-shell relative py-16 sm:py-20 lg:py-28">
        <Reveal>
          {eyebrow ? (
            <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent sm:mb-5">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display max-w-4xl text-3xl font-semibold tracking-tight text-metallic sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {title}
          </h1>
          <div className="omnqor-rise-line mt-5 h-px w-14 bg-omnqor-accent/80 sm:mt-7 sm:w-16" />
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-omnqor-muted sm:mt-6 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export function CinematicPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-white/[0.08] bg-black/45 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-omnqor-accent/35 hover:shadow-[0_30px_90px_rgba(0,122,255,0.12)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/55 to-transparent" />
      {children}
    </div>
  );
}
