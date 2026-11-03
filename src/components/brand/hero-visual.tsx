import { OmnqorLogo } from "@/components/brand/logo";
import { HexField } from "@/components/brand/hex-field";
import { CoreFrame } from "@/components/brand/core-frame";

export function HeroVisual() {
  return (
    <CoreFrame>
      <div className="relative px-4 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <HexField />
        <div
          className="pointer-events-none absolute left-1/2 top-[46%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.2),transparent_62%)] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-[760px]">
          <OmnqorLogo priority sizes="(max-width: 768px) 90vw, 760px" />
        </div>
      </div>
    </CoreFrame>
  );
}
