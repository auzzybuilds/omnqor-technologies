import type { Metadata } from "next";
import { OmnqorLogo } from "@/components/brand/logo";
import { PageHero, Section, SectionHeading } from "@/components/shared/section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why OMNQOR exists—the philosophy behind the name, our mission, and a long-term ambition to develop technology products and businesses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Why OMNQOR exists"
        description="OMNQOR exists to bring talented people, powerful technology, and ambitious ideas together—so we can build things that would be impossible individually."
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
              description="OMNI speaks to broad reach, interconnected capabilities, and limitless possibility. CORE is the foundation that powers everything. Together they name a company built to connect capability at the center of what comes next."
            />
          </div>
        </div>
      </Section>

      <Section className="border-y border-omnqor-border bg-omnqor-elevated/50">
        <div className="grid gap-10 md:grid-cols-2">
          <article>
            <h2 className="font-display text-2xl font-semibold">Mission</h2>
            <p className="mt-4 text-sm leading-relaxed text-omnqor-muted sm:text-base">
              Engineer software, products, and collaborative systems that help
              exceptional people work together with clarity and ambition.
            </p>
          </article>
          <article>
            <h2 className="font-display text-2xl font-semibold">Vision</h2>
            <p className="mt-4 text-sm leading-relaxed text-omnqor-muted sm:text-base">
              Become a durable technology company and innovation ecosystem—where
              developers, founders, and businesses can form teams, ship products,
              and grow ventures with shared standards of excellence.
            </p>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Standards"
          title="Engineering excellence is non-negotiable"
          description="We treat architecture, security, maintainability, and honest communication as core product qualities—not afterthoughts."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            "Prefer clear systems over clever shortcuts",
            "Validate assumptions with working software",
            "Document decisions that matter",
            "Protect user data and administrative trust boundaries",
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

      <Section className="border-t border-omnqor-border">
        <SectionHeading
          eyebrow="Collective intelligence"
          title="Collaboration as infrastructure"
          description="OMNQOR is designed as more than a single product team. The long-term ambition is to develop technology products and businesses by connecting skilled people around shared goals—with Network, Labs, Ventures, and Systems as the structure for that work."
        />
        <p className="max-w-3xl text-sm leading-relaxed text-omnqor-muted">
          We do not invent company history, founders, awards, or achievements.
          Progress will be published when it is real.
        </p>
      </Section>
    </>
  );
}
