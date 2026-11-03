import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getProjectBySlug, listPublicProjects } from "@/lib/store/local-store";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await listPublicProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        eyebrow="Project"
        title={project.title}
        description={project.summary}
      />
      <Section>
        <div className="mb-6 flex flex-wrap gap-2">
          <Badge tone={project.isConcept ? "warning" : "accent"}>
            {project.isConcept ? "Concept / demonstration data" : project.status}
          </Badge>
          <Badge>{project.status.replaceAll("_", " ")}</Badge>
        </div>

        <div
          className="mb-10 flex h-56 items-center justify-center border border-omnqor-border bg-[linear-gradient(135deg,#07080a,#12151c_50%,rgba(0,122,255,0.2))] sm:h-72"
          aria-hidden="true"
        >
          <span className="font-display text-sm tracking-[0.22em] text-omnqor-subtle">
            VISUAL PREVIEW PLACEHOLDER
          </span>
        </div>

        <div className="prose-omnqor max-w-3xl space-y-4 text-omnqor-muted">
          <p className="leading-relaxed">{project.description}</p>
        </div>

        <div className="mt-10">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-omnqor-subtle">
            Technologies
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <Link
            href="/projects"
            className={cn(buttonVariants({ variant: "secondary" }))}
          >
            Back to projects
          </Link>
        </div>
      </Section>
    </>
  );
}
