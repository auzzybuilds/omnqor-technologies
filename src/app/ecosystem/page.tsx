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
        <div className="space-y-8">
          {ecosystemPillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="grid gap-6 border border-white/[0.08] bg-omnqor-panel/20 p-6 sm:p-8 lg:grid-cols-[140px_1fr]"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-omnqor-subtle">
                  0{index + 1}
                </p>
                <Badge tone="accent">{pillar.status}</Badge>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-omnqor-text sm:text-3xl">
                  {pillar.name}
                </h2>
                <p className="mt-3 max-w-3xl text-base text-omnqor-muted">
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

      <Section className="border-t border-white/[0.06]">
        <div className="max-w-2xl space-y-5">
          <h2 className="font-display text-3xl font-semibold">
            Built to grow into a collaboration platform
          </h2>
          <p className="text-omnqor-muted">
            Network is designed to expand into profiles, skills, project spaces,
            team formation, and collaboration tools. The public site is the
            foundation—the platform comes as the ecosystem matures.
          </p>
          <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
            Build with OMNQOR
          </Link>
        </div>
      </Section>
    </>
  );
}
