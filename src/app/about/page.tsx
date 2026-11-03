import type { Metadata } from "next";
import { OmnqorLogo } from "@/components/brand/logo";
import { HexField } from "@/components/brand/hex-field";
import { PageHero, Section, SectionHeading } from "@/components/shared/section";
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
      <PageHero
        eyebrow="About"
        title="Why OMNQOR exists"
        description={brand.mission}
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="relative overflow-hidden border border-white/[0.08] bg-black">
            <HexField className="opacity-60" />
            <div className="relative px-6 py-12 sm:px-10 sm:py-16">
              <OmnqorLogo sizes="(max-width: 1024px) 90vw, 520px" />
            </div>
          </div>
          <div className="space-y-5">
            <SectionHeading
              eyebrow="Name"
              title="OMNI + CORE"
              description="OMNI is breadth—interconnected capability and open possibility. CORE is the foundation that powers everything. Together they define a company built to sit at the center of what comes next."
            />
          </div>
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-black">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="border border-white/[0.08] bg-omnqor-elevated/50 p-8">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-omnqor-accent">
              Mission
            </p>
            <p className="mt-5 text-lg font-light leading-relaxed text-omnqor-silver">
              {brand.mission}
            </p>
          </article>
          <article className="border border-white/[0.08] bg-omnqor-elevated/50 p-8">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-omnqor-accent">
              Vision
            </p>
            <p className="mt-5 text-lg font-light leading-relaxed text-omnqor-silver">
              {brand.vision}
            </p>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Standards"
          title="Engineering excellence is the baseline"
          description="Architecture, security, maintainability, and clear communication are product qualities—not optional extras."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Design systems that stay clear under complexity",
            "Prove ideas with working software",
            "Document decisions that shape the product",
            "Protect data, access, and operational trust",
          ].map((item, index) => (
            <div
              key={item}
              className="flex gap-4 border border-white/[0.08] bg-black/30 px-5 py-5"
            >
              <span className="font-mono text-xs text-omnqor-accent">
                0{index + 1}
              </span>
              <p className="text-sm text-omnqor-muted sm:text-base">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/[0.06]">
        <SectionHeading
          eyebrow="Ambition"
          title="Products, people, and ventures—connected"
          description="OMNQOR is more than a single product team. Through Network, Labs, Ventures, and Systems, we are building the structure to develop technology, form teams, and grow businesses around shared goals."
        />
        <p className="font-display text-xl tracking-tight text-omnqor-silver sm:text-2xl">
          Engineering. Intelligence. Innovation. Together.
        </p>
      </Section>
    </>
  );
}
