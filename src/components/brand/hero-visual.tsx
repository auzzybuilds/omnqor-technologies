import { OmnqorLogo } from "@/components/brand/logo";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div
        className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.18),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full border border-white/5 animate-omnqor-pulse-ring"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-2xl border border-omnqor-border bg-black shadow-[0_0_80px_rgba(0,122,255,0.12)]">
        <OmnqorLogo priority sizes="(max-width: 768px) 90vw, 520px" />
      </div>
    </div>
  );
}
