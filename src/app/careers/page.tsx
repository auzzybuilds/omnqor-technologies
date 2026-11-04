import type { Metadata } from "next";
import Link from "next/link";
import { CinematicPageHero } from "@/components/shared/cinematic-shell";
import { Section, SectionHeading } from "@/components/shared/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work at OMNQOR—engineering standards, collaborative culture, and open roles when available.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  const openRoles: Array<{
    title: string;
    type: string;
    location: string;
  }> = [];

  return (
    <>
      <CinematicPageHero
        eyebrow="Careers"
        title="Build with high standards"
        description="OMNQOR hires for craft, clarity, and collaborative ambition. When roles open, they will be listed here."
      />

      <Section>
        <SectionHeading
          eyebrow="Culture"
          title="Serious work. Clear communication."
          description="Direct feedback, documented decisions, and respect for both deep focus and shared problem-solving."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Engineering standards",
              body: "Typed interfaces, tested critical paths, secure defaults, and production-minded reviews.",
            },
            {
              title: "Collaboration",
              body: "Cross-discipline teams that treat product, design, and infrastructure as one system.",
            },
            {
              title: "Ownership",
              body: "Room to own hard problems—and accountability for the quality of what ships.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-t border-white/[0.08] pt-5"
            >
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-omnqor-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-omnqor-elevated/40">
        <SectionHeading
          eyebrow="Open positions"
          title="Current openings"
          description="Roles are listed only when we are actively hiring."
        />
        {openRoles.length === 0 ? (
          <div className="border border-dashed border-white/15 px-6 py-14 text-center">
            <h3 className="font-display text-2xl font-semibold">
              No open roles right now
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
              You can still introduce yourself through Build With Us. We welcome
              strong applications from people who want to help build OMNQOR.
            </p>
            <Link
              href="/build"
              className={cn(buttonVariants({ size: "lg" }), "mt-6 inline-flex")}
            >
              Submit an application
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.08] border border-white/[0.08]">
            {openRoles.map((role) => (
              <li
                key={role.title}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-medium text-omnqor-text">{role.title}</h3>
                  <p className="text-sm text-omnqor-muted">
                    {role.type} · {role.location}
                  </p>
                </div>
                <Link href="/build" className={cn(buttonVariants({ size: "sm" }))}>
                  Apply
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Process"
          title="How applications work"
          description="Apply through Build With Us. Our team reviews submissions and follows up when there is a fit—whether for an open role or future collaboration."
        />
      </Section>
    </>
  );
}
