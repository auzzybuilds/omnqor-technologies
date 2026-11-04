import type { Metadata } from "next";
import { OmnqorLogo } from "@/components/brand/logo";
import { HexField } from "@/components/brand/hex-field";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import {
  CinematicPageHero,
  CinematicPanel,
} from "@/components/shared/cinematic-shell";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why OMNQOR exists—our philosophy, mission, and ambition to build technology products and businesses together.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="About"
        title="Why OMNQOR exists"
        description={brand.mission}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <CinematicPanel>
              <div className="relative overflow-hidden">
                <HexField className="opacity-60" />
                <div className="relative px-6 py-12 sm:px-10 sm:py-16">
                  <OmnqorLogo sizes="(max-width: 1024px) 90vw, 520px" />
                </div>
              </div>
            </CinematicPanel>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
                Name
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                OMNI + CORE
              </h2>
              <p className="mt-5 max-w-md text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
                Breadth and foundation. Built to sit at the center of what comes
                next.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-black">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-omnqor-accent">
                Mission
              </p>
              <p className="mt-5 text-lg font-light leading-relaxed text-omnqor-silver sm:text-xl">
                {brand.mission}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-omnqor-accent">
                Vision
              </p>
              <p className="mt-5 text-lg font-light leading-relaxed text-omnqor-silver sm:text-xl">
                {brand.vision}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <p className="font-display text-2xl tracking-tight text-omnqor-silver sm:text-3xl">
            Engineering. Intelligence. Innovation. Together.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
