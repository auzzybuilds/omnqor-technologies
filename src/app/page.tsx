export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="omnqor-hero-atmosphere absolute inset-0" />
        <div className="omnqor-grid-bg absolute inset-0" />
        <div className="omnqor-scan pointer-events-none absolute inset-0" />

        <div className="omnqor-shell relative flex min-h-[calc(100svh-4.25rem)] flex-col justify-center py-14 sm:py-16 lg:py-20">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <p className="animate-omnqor-fade-up text-[0.72rem] font-medium uppercase tracking-[0.32em] text-omnqor-accent">
              Software company · Innovation ecosystem
            </p>

            <div className="animate-omnqor-fade-up animate-delay-1 mt-8 w-full sm:mt-10">
              <h1 className="sr-only">{brand.tagline}</h1>
              <HeroVisual />
            </div>

            <p className="animate-omnqor-fade-up animate-delay-2 mx-auto mt-8 max-w-2xl text-[1.05rem] font-light leading-relaxed text-omnqor-muted sm:mt-10 sm:text-xl">
              We bring exceptional people, emerging technologies, and ambitious
              ideas together to engineer what comes next.
            </p>

            <div className="animate-omnqor-fade-up animate-delay-3 mt-9 flex w-full max-w-md flex-col gap-3 sm:mt-11 sm:max-w-none sm:flex-row sm:justify-center">
              <Link
                href="/ecosystem"
                className={cn(buttonVariants({ size: "lg" }), "sm:min-w-[180px]")}
              >
                Explore OMNQOR
              </Link>
              <Link
                href="/build"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "sm:min-w-[180px]",
                )}
              >
                Build With Us
              </Link>
            </div>
          </div>

          <div className="animate-omnqor-fade-up animate-delay-4 mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 text-left sm:mt-16 sm:grid-cols-3 sm:gap-8 lg:mt-20">
            {[
              {
                label: "Build",
                copy: "Software products, systems, and technical infrastructure.",
              },
              {
                label: "Connect",
                copy: "Engineers, founders, and teams collaborating with intent.",
              },
              {
                label: "Advance",
                copy: "Labs, ventures, and long-horizon product development.",
              },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-omnqor-silver">
                  {item.label}
                </p>
                <p className="text-sm font-light leading-relaxed text-omnqor-muted">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.06] bg-omnqor-elevated/30">
        <div className="omnqor-shell grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-4">
          {["Network", "Labs", "Ventures", "Systems"].map((name) => (
            <div
              key={name}
              className="bg-omnqor-bg px-4 py-6 text-center sm:py-8"
            >
              <p className="font-display text-[0.65rem] font-medium uppercase tracking-[0.24em] text-omnqor-subtle">
                OMNQOR
              </p>
              <p className="mt-2 font-display text-sm font-semibold tracking-[0.14em] text-omnqor-silver sm:text-base">
                {name}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
              Company
            </p>
            <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
              Built to connect
              <span className="block text-omnqor-muted">capability.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-center space-y-6 border-l border-white/[0.08] pl-0 text-base font-light leading-relaxed text-omnqor-muted sm:text-lg lg:pl-12">
            <p>
              OMNQOR exists to bring talented people, powerful technology, and
              ambitious ideas into one place—so work that would be impossible
              alone becomes possible together.
            </p>
            <p>
              We are a technology company and innovation ecosystem: engineering
              products, forming teams, and creating infrastructure for
              collaboration and venture creation.
            </p>
            <Link
              href="/about"
              className="inline-flex w-fit items-center gap-2 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
            >
              About OMNQOR
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </Section>

      <div className="omnqor-hairline" />

      <Section>
        <SectionHeading
          eyebrow="Standards"
          title="Engineering. Intelligence. Innovation."
          description="Operating commitments—not marketing filler."
        />
        <div className="grid gap-0 border-y border-white/[0.08] md:grid-cols-3">
          {[
            {
              index: "01",
              title: "Engineering",
              body: "Architecture, reliability, and systems thinking as the foundation of everything we build.",
            },
            {
              index: "02",
              title: "Intelligence",
              body: "Collective capability—skilled people, shared knowledge, and clear decisions around hard technical work.",
            },
            {
              index: "03",
              title: "Innovation",
              body: "Room to experiment, form teams, and turn strong ideas into products and ventures—without inventing progress that has not happened yet.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-b border-white/[0.08] py-9 md:border-b-0 md:border-r md:px-8 md:py-12 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="font-mono text-xs tracking-wider text-omnqor-accent">
                {item.index}
              </p>
              <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-omnqor-muted sm:text-[0.95rem]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-black">
        <SectionHeading
          eyebrow="Direction"
          title="What we are building toward"
          description="Active directions—stated clearly, without inflated claims."
        />
        <ol className="space-y-0">
          {[
            "Software product engineering and systems design",
            "Developer collaboration and technical community infrastructure",
            "Applied research and experimentation environments",
            "Venture-building pathways for technical founders",
          ].map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-5 border-t border-white/[0.08] py-6 sm:gap-10 sm:py-7"
            >
              <span className="font-mono text-xs text-omnqor-accent pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg font-medium tracking-tight text-omnqor-silver sm:text-xl">
                {item}
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="mb-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Ecosystem"
            title="Four pillars in formation"
            description="Network, Labs, Ventures, and Systems—planned or developing. Not falsely presented as finished products."
          />
          <Link
            href="/ecosystem"
            className="mb-12 inline-flex shrink-0 items-center gap-2 pb-1 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
          >
            View ecosystem
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="border-t border-white/[0.08]">
          {ecosystemPillars.map((pillar, index) => (
            <Link
              key={pillar.id}
              href={`/ecosystem#${pillar.id}`}
              className="group grid gap-3 border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:gap-10"
            >
              <span className="font-mono text-xs text-omnqor-subtle">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-omnqor-text">
                  {pillar.name}
                </h3>
                <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-omnqor-muted sm:text-base">
                  {pillar.summary}
                </p>
              </div>
              <Badge tone="accent" className="w-fit self-start sm:self-center">
                {pillar.status}
              </Badge>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/[0.06]">
        <div className="mb-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Work shown with honesty"
            description="Public entries appear when ready. Concept work is labeled. Completed products are not invented."
          />
          <Link
            href="/projects"
            className="mb-12 inline-flex shrink-0 items-center gap-2 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
          >
            All projects
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-sm text-omnqor-muted">No public projects yet.</p>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-white/[0.08] bg-omnqor-elevated/50 p-6 transition-colors hover:border-white/20 sm:p-8"
              >
                <div
                  className="mb-7 flex h-44 items-end border border-white/[0.06] bg-[radial-gradient(circle_at_20%_15%,rgba(0,122,255,0.28),transparent_42%),linear-gradient(160deg,#0c0c10_0%,#000_70%)] p-5"
                  aria-hidden="true"
                >
                  <span className="font-display text-[0.65rem] tracking-[0.22em] text-omnqor-subtle">
                    OMNQOR SYSTEMS
                  </span>
                </div>
                <Badge tone={project.isConcept ? "warning" : "accent"}>
                  {project.isConcept ? "Concept" : project.status}
                </Badge>
                <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-omnqor-muted">
                  {project.summary}
                </p>
                <p className="mt-5 text-xs tracking-wide text-omnqor-subtle">
                  {project.technologies.join("  ·  ")}
                </p>
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section>
        <div className="relative overflow-hidden border border-white/[0.08] bg-black px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          <div className="omnqor-hero-atmosphere absolute inset-0 opacity-90" />
          <div className="omnqor-grid-bg absolute inset-0 opacity-40" />
          <div className="relative max-w-3xl space-y-7">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
              Build with us
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
              Build what would be impossible alone.
            </h2>
            <p className="max-w-xl text-base font-light text-omnqor-muted sm:text-lg">
              Engineers, designers, founders, and operators—if you want to
              contribute to the OMNQOR ecosystem, start here.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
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
