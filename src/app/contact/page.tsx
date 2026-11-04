import type { Metadata } from "next";
import { ProjectInquiryForm } from "@/components/home/project-inquiry-form";
import {
  CinematicPageHero,
  CinematicPanel,
} from "@/components/shared/cinematic-shell";
import { Section, SectionHeading } from "@/components/shared/section";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with OMNQOR—share your name, email, company, and project description.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="Contact"
        title="What are we building next?"
        description="Tell us about the system, product, or capability you want to build. We review every thoughtful inquiry."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Project inquiry"
              title="Start a conversation"
              description="Name, email, company, and a clear project description—enough for us to respond with substance."
            />
            <div className="space-y-2 text-sm text-omnqor-muted">
              <a
                href={`mailto:${brand.supportEmail}`}
                className="inline-flex text-omnqor-accent hover:underline"
              >
                {brand.supportEmail}
              </a>
              <p className="text-xs text-omnqor-subtle">
                Phone placeholder for replacement: {brand.supportPhone}
              </p>
            </div>
          </div>
          <CinematicPanel className="p-5 sm:p-8">
            <ProjectInquiryForm />
          </CinematicPanel>
        </div>
      </Section>
    </>
  );
}
