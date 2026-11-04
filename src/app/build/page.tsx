import type { Metadata } from "next";
import { ApplicationForm } from "@/components/forms/application-form";
import {
  CinematicPageHero,
  CinematicPanel,
} from "@/components/shared/cinematic-shell";
import { Section, SectionHeading } from "@/components/shared/section";
import { roles } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Build With Us",
  description:
    "Join OMNQOR as an engineer, designer, founder, or technical operator—and help build the core of what's next.",
  alternates: { canonical: "/build" },
};

export default function BuildPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="Build With Us"
        title="Bring your craft to the core"
        description="OMNQOR is looking for people who want to engineer products, collaborate across disciplines, and help grow an innovation ecosystem with high standards."
      />

      <Section>
        <SectionHeading
          eyebrow="Who should apply"
          title="Builders we want to work with"
          description="Whether you write systems software, design products, or found companies—introduce yourself with clarity and ambition."
        />
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <li
              key={role}
              className="border border-white/[0.08] bg-omnqor-panel/20 px-4 py-3 text-sm text-omnqor-muted transition-colors hover:border-omnqor-accent/40 hover:text-omnqor-silver"
            >
              {role}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-white/[0.06] bg-omnqor-elevated/30">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Application"
              title="Tell us who you are"
              description="Share your background, skills, and why you want to build with OMNQOR. We review every thoughtful application."
            />
          </div>
          <CinematicPanel className="p-5 sm:p-8">
            <ApplicationForm />
          </CinematicPanel>
        </div>
      </Section>
    </>
  );
}
