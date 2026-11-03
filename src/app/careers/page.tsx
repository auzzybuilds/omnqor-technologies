import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, SectionHeading } from "@/components/shared/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "OMNQOR culture, engineering standards, collaboration philosophy, and open positions—honest empty state when no roles are open.",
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
      <PageHero
        eyebrow="Careers"
        title="Build with high standards"
        description="OMNQOR hires for craft, clarity, and collaborative ambition. When roles open, they will be listed here with a clear application path."
      />

      <Section>
        <SectionHeading
          eyebrow="Culture"
          title="Serious work. Honest communication."
          description="We prefer direct feedback, documented decisions, and respect for both deep focus and shared problem-solving."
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
              title: "Growth",
              body: "Room to own hard problems—and accountability for the quality of what ships.",
            },
          ].map((item) => (
            <article key={item.title} className="border-t border-omnqor-border pt-5">
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-omnqor-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-y border-omnqor-border bg-omnqor-elevated/40">
        <SectionHeading
          eyebrow="Open positions"
          title="Current openings"
          description="Roles appear only when they are real."
        />
        {openRoles.length === 0 ? (
          <div className="border border-dashed border-omnqor-border-strong px-6 py-14 text-center">
            <h3 className="font-display text-2xl font-semibold">
              No open roles right now
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
              You can still introduce yourself through Build With Us. We review
              thoughtful applications even when we are not actively hiring for a
              titled position.
            </p>
            <Link
              href="/build"
              className={cn(buttonVariants({ size: "lg" }), "mt-6 inline-flex")}
            >
              Submit an application
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-omnqor-border border border-omnqor-border">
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
          title="Application workflow"
          description="Submit through Build With Us. Applications are stored securely, reviewed by administrators, and updated through defined statuses: New, Reviewing, Interview, Accepted, or Declined."
        />
      </Section>
    </>
  );
}
