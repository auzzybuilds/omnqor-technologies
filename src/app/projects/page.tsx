export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { listPublicProjects } from "@/lib/store/local-store";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software and products developed by OMNQOR—concept and internal work clearly marked. No invented completed projects.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await listPublicProjects();

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Showcase without fiction"
        description="Public project entries appear here when they are ready to discuss. Concept work is labeled. Completed products are not invented."
      />

      <Section>
        {projects.length === 0 ? (
          <div className="border border-dashed border-omnqor-border-strong bg-omnqor-panel/20 px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-semibold">
              No public releases yet
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
              OMNQOR Systems is in development. When products or open concepts
              are ready for public detail, they will be listed here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-omnqor-border bg-omnqor-panel/20 p-6 transition-colors hover:border-omnqor-border-strong"
              >
                <div
                  className="mb-5 flex h-36 items-center justify-center border border-omnqor-border bg-[linear-gradient(135deg,#0c0e12,#12151c_45%,rgba(0,122,255,0.18))]"
                  aria-hidden="true"
                >
                  <span className="font-display text-xs tracking-[0.2em] text-omnqor-subtle">
                    PREVIEW
                  </span>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone={project.isConcept ? "warning" : "accent"}>
                    {project.isConcept ? "Concept / demo" : project.status}
                  </Badge>
                </div>
                <h2 className="font-display text-xl font-semibold group-hover:text-white">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-omnqor-muted">
                  {project.summary}
                </p>
                <p className="mt-4 text-xs text-omnqor-subtle">
                  {project.technologies.join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
