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
    "OMNQOR Network, Labs, Ventures, and Systems—planned and developing initiatives that form the OMNQOR innovation ecosystem.",
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Ecosystem"
        title="One company. Four developing pillars."
        description="OMNQOR is building an interconnected ecosystem for people and software. Each pillar below is planned or in development—not falsely presented as a finished operating product."
      />

      <Section>
        <div className="space-y-8">
          {ecosystemPillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="grid gap-6 border border-omnqor-border bg-omnqor-panel/20 p-6 sm:p-8 lg:grid-cols-[140px_1fr]"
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

      <Section className="border-t border-omnqor-border">
        <div className="max-w-2xl space-y-5">
          <h2 className="font-display text-3xl font-semibold">
            Architecture ready for a collaboration platform
          </h2>
          <p className="text-omnqor-muted">
            The website is structured so Network can later expand into
            registration, profiles, skills, project spaces, messaging, and
            moderation. Those features are intentionally not mocked on the
            public site.
          </p>
          <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
            Join the build
          </Link>
        </div>
      </Section>
    </>
  );
}
