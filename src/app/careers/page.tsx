import type { Metadata } from "next";
import Link from "next/link";
import { CinematicPageHero } from "@/components/shared/cinematic-shell";
import { Section, SectionHeading } from "@/components/shared/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work with OMNQOR—engineering standards, collaborative culture, and openings when available.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="Careers"
        title="Build with high standards"
        description="OMNQOR hires for craft, clarity, and collaborative ambition. When roles open, they will be listed here."
      />

      <Section className="border-y border-white/[0.06] bg-omnqor-elevated/40">
        <SectionHeading
          eyebrow="Open positions"
          title="Current openings"
          description="Roles are listed only when we are actively hiring."
        />
        <div className="border border-dashed border-white/15 px-6 py-14 text-center">
          <h3 className="font-display text-2xl font-semibold text-white">
            No open roles right now
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
            You can still reach us through Contact if you want to introduce
            yourself for future collaboration.
          </p>
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "lg" }), "mt-6 inline-flex")}
          >
            Contact OMNQOR
          </Link>
        </div>
      </Section>
    </>
  );
}
