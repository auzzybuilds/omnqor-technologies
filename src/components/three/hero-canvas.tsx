"use client";

import { useEffect, useSyncExternalStore, useState } from "react";
import { canUseWebGL, isMobileViewport, prefersReducedMotion } from "@/lib/webgl";
import { HeroStageFallback } from "@/components/brand/hero-stage";

type SceneProps = {
  mobile: boolean;
  immersive?: boolean;
  networkPhase?: number;
};

function subscribeMobile(onStoreChange: () => void) {
  const media = window.matchMedia("(max-width: 768px)");
  media.addEventListener("change", onStoreChange);
  window.addEventListener("resize", onStoreChange);
  return () => {
    media.removeEventListener("change", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function getMobileSnapshot() {
  return isMobileViewport();
}

function getMobileServerSnapshot() {
  return false;
}

export function HeroCanvas({
  immersive = false,
  networkPhase = 0,
}: {
  immersive?: boolean;
  networkPhase?: number;
}) {
  const mobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  );
  const [view, setView] = useState<"boot" | "fallback" | "webgl">("boot");
  const [Scene, setScene] = useState<React.ComponentType<SceneProps> | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    const failSafe = window.setTimeout(() => {
      setView((current) => (current === "boot" ? "fallback" : current));
    }, 2500);

    const boot = async () => {
      if (!canUseWebGL() || prefersReducedMotion()) {
        if (!cancelled) setView("fallback");
        window.clearTimeout(failSafe);
        return;
      }

      try {
        const mod = await import("@/components/three/webgl-hero");
        if (cancelled) return;
        setScene(() => mod.WebGLHero);
        setView("webgl");
        window.clearTimeout(failSafe);
      } catch (error) {
        console.error("WebGL hero failed to load", error);
        if (!cancelled) setView("fallback");
        window.clearTimeout(failSafe);
      }
    };

    const handle = window.setTimeout(() => {
      void boot();
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(handle);
      window.clearTimeout(failSafe);
    };
  }, []);

  if (view === "boot") {
    return (
      <div className="relative h-full w-full overflow-hidden" aria-hidden="true">
        <div className="omnqor-hero-atmosphere absolute inset-0" />
        <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_45%,rgba(0,122,255,0.18),transparent_55%)]" />
      </div>
    );
  }

  if (view === "fallback" || !Scene) {
    return <HeroStageFallback />;
  }

  return (
    <Scene mobile={mobile} immersive={immersive} networkPhase={networkPhase} />
  );
}
