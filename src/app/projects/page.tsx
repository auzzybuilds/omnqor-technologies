export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { listPublicProjects } from "@/lib/store/local-store";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software and products from OMNQOR Systems—concepts and releases with clear status.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await listPublicProjects();

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="What we are building"
        description="Products, platforms, and technical work from OMNQOR Systems. Status is labeled clearly as each initiative moves forward."
      />

      <Section>
        {projects.length === 0 ? (
          <div className="border border-dashed border-white/15 bg-omnqor-panel/20 px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-semibold">
              Projects coming soon
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
              OMNQOR Systems is in active development. Product pages will appear
              here as concepts and releases are ready to share.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-white/[0.08] bg-omnqor-panel/20 p-6 transition-colors hover:border-white/20"
              >
                <div
                  className="mb-5 flex h-36 items-center justify-center border border-white/[0.06] bg-[linear-gradient(135deg,#0c0e12,#12151c_45%,rgba(0,122,255,0.18))]"
                  aria-hidden="true"
                >
                  <span className="font-display text-xs tracking-[0.2em] text-omnqor-subtle">
                    OMNQOR SYSTEMS
                  </span>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone={project.isConcept ? "warning" : "accent"}>
                    {project.isConcept ? "Concept" : project.status}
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
