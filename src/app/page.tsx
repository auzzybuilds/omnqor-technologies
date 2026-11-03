export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroVisual } from "@/components/brand/hero-visual";
import { Section, SectionHeading } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { brand, ecosystemPillars } from "@/lib/brand";
import { listPublicProjects } from "@/lib/store/local-store";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const projects = await listPublicProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3456",
    description: brand.description,
    slogan: brand.tagline,
    logo: "/brand/omnqor-logo.jpg",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-omnqor-border">
        <div className="omnqor-hero-glow absolute inset-0" />
        <div className="omnqor-grid-bg absolute inset-0 opacity-50" />
        <div className="omnqor-noise relative">
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-28">
            <div className="animate-omnqor-fade-up space-y-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-omnqor-accent">
                OMNQOR Technologies
              </p>
              <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-omnqor-text sm:text-5xl lg:text-6xl">
                {brand.tagline}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-omnqor-muted sm:text-lg">
                We bring exceptional people, emerging technologies, and
                ambitious ideas together to engineer what comes next.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/ecosystem"
                  className={cn(buttonVariants({ size: "lg" }))}
                >
                  Explore OMNQOR
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/build"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                  )}
                >
                  Build With Us
                </Link>
              </div>
            </div>
            <div className="animate-omnqor-fade-up [animation-delay:120ms]">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Company"
          title="A technology company and innovation ecosystem"
          description="OMNQOR connects developers, engineers, founders, entrepreneurs, and businesses to build software, develop products, collaborate on projects, and launch new ventures."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Engineering",
              body: "Serious software craft—architecture, reliability, and systems thinking as the foundation of everything we build.",
            },
            {
              title: "Intelligence",
              body: "Collective capability: skilled people, shared knowledge, and clear decision-making around ambitious technical work.",
            },
            {
              title: "Innovation",
              body: "Room to experiment, form teams, and turn strong ideas into products and ventures—without inventing progress that has not happened yet.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-t border-omnqor-border pt-5"
            >
              <h3 className="font-display text-xl font-semibold text-omnqor-text">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-omnqor-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-y border-omnqor-border bg-omnqor-elevated/60">
        <SectionHeading
          eyebrow="Capabilities"
          title="What we are building toward"
          description="These are active directions—not inflated claims about scale, clients, or shipped platforms."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            "Software product engineering and systems design",
            "Developer collaboration and technical community infrastructure",
            "Applied research and experimentation environments",
            "Venture-building pathways for technical founders",
          ].map((item) => (
            <li
              key={item}
              className="flex gap-3 border border-omnqor-border bg-omnqor-panel/40 px-4 py-4 text-sm text-omnqor-muted"
            >
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-omnqor-accent" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Ecosystem"
          title="Four pillars. Honest status."
          description="OMNQOR Network, Labs, Ventures, and Systems are planned or developing initiatives. None are presented here as fully operating products."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {ecosystemPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="border border-omnqor-border bg-omnqor-panel/30 p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-omnqor-text">
                  {pillar.name}
                </h3>
                <Badge tone="accent">{pillar.status}</Badge>
              </div>
              <p className="text-sm leading-relaxed text-omnqor-muted">
                {pillar.summary}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 text-sm text-omnqor-accent hover:underline"
          >
            Explore the ecosystem
            <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      <Section className="border-y border-omnqor-border">
        <SectionHeading
          eyebrow="Projects"
          title="Work in progress, clearly labeled"
          description="We do not invent completed products. Concept and internal work appear here only when it helps explain direction."
        />
        {projects.length === 0 ? (
          <p className="text-sm text-omnqor-muted">
            No public projects yet. Check back as OMNQOR Systems matures.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-omnqor-border bg-omnqor-panel/20 p-6 transition-colors hover:border-omnqor-border-strong"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={project.isConcept ? "warning" : "accent"}>
                    {project.isConcept ? "Concept" : project.status}
                  </Badge>
                </div>
                <h3 className="font-display text-xl font-semibold text-omnqor-text group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-omnqor-muted">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section>
        <div className="relative overflow-hidden border border-omnqor-border bg-omnqor-panel/40 px-6 py-12 sm:px-10">
          <div className="omnqor-hero-glow absolute inset-0 opacity-60" />
          <div className="relative max-w-2xl space-y-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Build what would be impossible alone.
            </h2>
            <p className="text-omnqor-muted">
              Engineers, designers, founders, and operators—if you want to
              contribute to the OMNQOR ecosystem, start here.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
                Apply to build
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                )}
              >
                Contact OMNQOR
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
