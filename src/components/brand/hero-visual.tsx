import { OmnqorLogo } from "@/components/brand/logo";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[760px]">
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[130%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.22),transparent_60%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative">
        <OmnqorLogo priority sizes="(max-width: 768px) 92vw, 760px" />
      </div>
    </div>
  );
}
