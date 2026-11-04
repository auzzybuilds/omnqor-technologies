"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { HexCoreScene } from "@/components/three/hex-core-scene";

export function WebGLHero({
  mobile,
  immersive = false,
}: {
  mobile: boolean;
  immersive?: boolean;
}) {
  const [scrollInfluence, setScrollInfluence] = useState(0);

  useEffect(() => {
    if (!immersive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = Math.max(window.innerHeight * 0.85, 1);
        setScrollInfluence(Math.min(Math.max(window.scrollY / max, 0), 1));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [immersive]);

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={mobile ? [1, 1.2] : [1, 1.7]}
        camera={{
          position: [0, 0.18, mobile ? 5.4 : 4.55],
          fov: immersive ? 46 : 42,
          near: 0.1,
          far: 48,
        }}
        gl={{
          antialias: !mobile,
          alpha: true,
          powerPreference: mobile ? "low-power" : "high-performance",
          stencil: false,
          depth: true,
        }}
        style={{ touchAction: "none" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x030304, immersive ? 1 : 0);
        }}
      >
        <Suspense fallback={null}>
          <HexCoreScene
            mobile={mobile}
            scrollInfluence={immersive ? scrollInfluence : 0}
          />
        </Suspense>
      </Canvas>
      {!immersive ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--omnqor-bg)] to-transparent lg:h-16" />
      ) : null}
    </div>
  );
}
