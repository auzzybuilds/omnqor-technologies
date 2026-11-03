import { OmnqorLogo } from "@/components/brand/logo";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[820px]">
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.22),transparent_60%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative px-2 sm:px-4">
        <OmnqorLogo priority sizes="(max-width: 768px) 94vw, 820px" />
      </div>
    </div>
  );
}
