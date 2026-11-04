import type { Metadata } from "next";
import Link from "next/link";
import { OmnqorLogo } from "@/components/brand/logo";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Section } from "@/components/shared/section";
import {
  CinematicPageHero,
  CinematicPanel,
} from "@/components/shared/cinematic-shell";
import { buttonVariants } from "@/components/ui/button";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "OMNQOR is a forward-thinking software and AI company focused on purposeful technology and long-term value.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="About"
        title="Purposeful technology. Long-term value."
        description={brand.mission}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <CinematicPanel>
              <div className="relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
                <OmnqorLogo sizes="(max-width: 1024px) 90vw, 520px" />
              </div>
            </CinematicPanel>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
                Identity
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                OMNI + CORE
              </h2>
              <p className="mt-5 max-w-md text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
                Breadth and foundation. Built to sit at the center of what comes
                next—intelligent software for a world that never stands still.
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
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <h2 className="font-display max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              What are we building next?
            </h2>
            <Magnetic>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }))}>
                Start a Project
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
