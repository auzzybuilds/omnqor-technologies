import type { Metadata } from "next";
import { OmnqorLogo } from "@/components/brand/logo";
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
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="border border-white/[0.08] bg-black px-6 py-10 sm:px-10">
            <OmnqorLogo sizes="(max-width: 1024px) 90vw, 480px" />
          </div>
          <div className="space-y-4">
            <SectionHeading
              eyebrow="Name"
              title="OMNI + CORE"
              description="OMNI is breadth—interconnected capability and open possibility. CORE is the foundation that powers everything. Together they define a company built to sit at the center of what comes next."
            />
          </div>
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-omnqor-elevated/50">
        <div className="grid gap-10 md:grid-cols-2">
          <article>
            <h2 className="font-display text-2xl font-semibold">Mission</h2>
            <p className="mt-4 text-sm leading-relaxed text-omnqor-muted sm:text-base">
              {brand.mission}
            </p>
          </article>
          <article>
            <h2 className="font-display text-2xl font-semibold">Vision</h2>
            <p className="mt-4 text-sm leading-relaxed text-omnqor-muted sm:text-base">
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
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            "Design systems that stay clear under complexity",
            "Prove ideas with working software",
            "Document decisions that shape the product",
            "Protect data, access, and operational trust",
          ].map((item) => (
            <li
              key={item}
              className="border-l-2 border-omnqor-accent/60 pl-4 text-sm text-omnqor-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-white/[0.06]">
        <SectionHeading
          eyebrow="Ambition"
          title="Products, people, and ventures—connected"
          description="OMNQOR is more than a single product team. Through Network, Labs, Ventures, and Systems, we are building the structure to develop technology, form teams, and grow businesses around shared goals."
        />
        <p className="max-w-3xl text-base font-light leading-relaxed text-omnqor-muted">
          Engineering. Intelligence. Innovation. Together.
        </p>
      </Section>
    </>
  );
}
