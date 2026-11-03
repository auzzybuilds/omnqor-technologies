import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ecosystemPillars } from "@/lib/brand";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "OMNQOR Network, Labs, Ventures, and Systems—the four pillars of the OMNQOR innovation ecosystem.",
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Ecosystem"
        title="One company. Four pillars."
        description="OMNQOR is building an interconnected ecosystem for people and software—so talent, technology, and ambitious ideas can move from collaboration to product to venture."
      />

      <Section>
        <div className="relative mb-14 overflow-hidden border border-white/[0.08] bg-black px-6 py-10 sm:px-10 sm:py-12">
          <div className="omnqor-circuit-mesh absolute inset-0 opacity-50" />
          <div className="relative mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {ecosystemPillars.map((pillar, index) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                className="group border border-white/[0.08] bg-white/[0.02] px-3 py-4 text-center transition-colors hover:border-omnqor-accent/40"
              >
                <p className="font-mono text-[0.6rem] text-omnqor-accent">
                  0{index + 1}
                </p>
                <p className="font-display mt-2 text-[0.7rem] font-semibold tracking-[0.14em] text-omnqor-silver sm:text-xs">
                  {pillar.name.replace("OMNQOR ", "").toUpperCase()}
                </p>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-0">
          {ecosystemPillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-28 grid gap-6 border-t border-white/[0.1] py-10 last:border-b last:border-white/[0.1] lg:grid-cols-[160px_1fr] lg:gap-12 lg:py-14"
            >
              <div className="space-y-4">
                <p className="font-mono text-xs text-omnqor-accent">
                  0{index + 1}
                </p>
                <Badge tone="accent">{pillar.status}</Badge>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-omnqor-text sm:text-3xl">
                  {pillar.name}
                </h2>
                <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
                  {pillar.summary}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-omnqor-subtle">
                  {pillar.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/[0.06] bg-black">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-2xl space-y-5">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
              Platform path
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Built to grow into a collaboration platform
            </h2>
            <p className="text-omnqor-muted">
              Network is designed to expand into profiles, skills, project
              spaces, team formation, and collaboration tools. The public site
              is the foundation—the platform comes as the ecosystem matures.
            </p>
          </div>
          <div>
            <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
              Build with OMNQOR
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
