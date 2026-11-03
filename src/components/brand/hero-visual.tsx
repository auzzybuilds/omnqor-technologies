import { OmnqorLogo } from "@/components/brand/logo";
import { HexField } from "@/components/brand/hex-field";
import { CoreFrame } from "@/components/brand/core-frame";

export function HeroVisual() {
  return (
    <CoreFrame>
      <div className="relative px-4 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10">
        <HexField />
        <div
          className="pointer-events-none absolute left-1/2 top-[46%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.2),transparent_62%)] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-[680px]">
          <OmnqorLogo priority sizes="(max-width: 768px) 90vw, 680px" />
        </div>
      </div>
    </CoreFrame>
  );
}
