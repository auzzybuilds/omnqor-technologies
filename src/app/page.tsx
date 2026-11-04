export const dynamic = "force-dynamic";
import Link from "next/link";
import { HeroStage } from "@/components/brand/hero-stage";
import { BrandMarquee } from "@/components/brand/marquee";
import { Section } from "@/components/shared/section";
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
        <div className="omnqor-grid-bg absolute inset-0 opacity-70" />
        <div className="omnqor-scan pointer-events-none absolute inset-0" />

        <div className="omnqor-shell relative grid min-h-[calc(100svh-5rem)] items-center gap-8 py-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-6 xl:gap-10">
          <div className="relative z-10 max-w-xl lg:max-w-none lg:py-10">
            <h1 className="animate-omnqor-fade-up">
              <span className="font-display block text-[clamp(3rem,8.5vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-metallic">
                OMNQOR
              </span>
              <span className="mt-4 block font-display text-[clamp(1rem,2.4vw,1.35rem)] font-medium uppercase tracking-[0.22em] text-omnqor-silver">
                {brand.tagline}
              </span>
            </h1>

            <p className="animate-omnqor-fade-up animate-delay-1 mt-6 max-w-sm text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
              People. Technology. Ideas. Built into what comes next.
            </p>

            <div className="animate-omnqor-fade-up animate-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ecosystem"
                className={cn(buttonVariants({ size: "lg" }), "sm:min-w-[168px]")}
              >
                Enter
              </Link>
              <Link
                href="/build"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "sm:min-w-[168px]",
                )}
              >
                Build With Us
              </Link>
            </div>
          </div>

          <div className="animate-omnqor-fade-up animate-delay-1 relative -mx-4 h-[480px] sm:-mx-0 sm:h-[540px] lg:h-[min(680px,calc(100svh-4.5rem))]">
            <HeroStage />
          </div>
        </div>
      </section>

      <BrandMarquee />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-3xl font-semibold tracking-tight text-metallic sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            A software company building the core of what&apos;s next.
          </p>
          <div className="omnqor-rise-line mx-auto mt-8 h-px w-16 bg-omnqor-accent" />
          <Link
            href="/about"
            className="mt-8 inline-block text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
          >
            About OMNQOR
          </Link>
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-black">
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemPillars.map((pillar, index) => (
            <Link
              key={pillar.id}
              href={`/ecosystem#${pillar.id}`}
              className="group border-t border-white/[0.08] px-1 py-10 transition-colors first:border-t-0 sm:border-t-0 sm:border-l sm:border-white/[0.08] sm:px-6 first:sm:border-l-0 first:sm:pl-0 hover:bg-white/[0.02]"
            >
              <p className="font-mono text-[0.62rem] text-omnqor-accent">
                0{index + 1}
              </p>
              <h2 className="font-display mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                {pillar.name.replace("OMNQOR ", "")}
              </h2>
            </Link>
          ))}
        </div>
      </Section>

      {projects.length > 0 ? (
        <Section>
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-white/[0.08] bg-black/40 p-6 transition-colors hover:border-white/20 sm:p-8"
              >
                <Badge tone={project.isConcept ? "warning" : "accent"}>
                  {project.isConcept ? "Concept" : project.status}
                </Badge>
                <h3 className="font-display mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm font-light text-omnqor-muted">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <div className="relative overflow-hidden border border-white/[0.08] bg-black px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="omnqor-hero-atmosphere absolute inset-0 opacity-90" />
          <div className="omnqor-grid-bg absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-xl space-y-7">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Build with us.
            </h2>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
                Apply
              </Link>
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
