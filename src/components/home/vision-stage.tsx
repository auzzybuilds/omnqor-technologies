"use client";

import { useEffect, useRef, useState } from "react";
import { HeroCanvas } from "@/components/three/hero-canvas";

/** Scroll-linked neural core → network expansion for the Vision section. */
export function VisionStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedFrame = requestAnimationFrame(() => setPhase(0.35));
      return () => cancelAnimationFrame(reducedFrame);
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const view = window.innerHeight || 1;
        const progress = 1 - Math.min(Math.max(rect.top / view, 0), 1);
        setPhase(Math.min(Math.max(progress, 0), 1));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative mx-auto h-[320px] w-full max-w-3xl sm:h-[420px] lg:h-[480px]"
    >
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.2),transparent_70%)] blur-2xl" />
      <HeroCanvas networkPhase={phase} />
    </div>
  );
}
