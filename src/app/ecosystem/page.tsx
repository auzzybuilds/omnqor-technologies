import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/shared/section";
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
        description="Network. Labs. Ventures. Systems."
      />

      <Section>
        <div className="space-y-0">
          {ecosystemPillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-28 grid gap-2 border-t border-white/[0.1] py-8 last:border-b last:border-white/[0.1] sm:gap-4 sm:py-12 lg:grid-cols-[120px_1fr] lg:gap-12 lg:py-16"
            >
              <p className="font-mono text-xs text-omnqor-accent">0{index + 1}</p>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {pillar.name}
                </h2>
                <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
                  {pillar.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/[0.06] bg-black">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Build with OMNQOR
          </h2>
          <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
            Apply
          </Link>
        </div>
      </Section>
    </>
  );
}
