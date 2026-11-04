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

        <div className="omnqor-shell relative grid items-center gap-3 py-6 sm:gap-8 sm:py-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-6 xl:gap-10">
          <div className="relative z-10 max-w-xl lg:max-w-none lg:py-10">
            <h1 className="animate-omnqor-fade-up">
              <span className="font-display block text-[clamp(2.45rem,10.5vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-metallic">
                OMNQOR
              </span>
              <span className="mt-2 block font-display text-[0.72rem] font-medium uppercase tracking-[0.18em] text-omnqor-silver sm:mt-4 sm:text-[clamp(1rem,2.4vw,1.35rem)] sm:tracking-[0.22em]">
                {brand.tagline}
              </span>
            </h1>

            <p className="animate-omnqor-fade-up animate-delay-1 mt-3 max-w-sm text-sm font-light leading-snug text-omnqor-muted sm:mt-6 sm:text-lg sm:leading-relaxed">
              People. Technology. Ideas. Built into what comes next.
            </p>

            <div className="animate-omnqor-fade-up animate-delay-2 mt-4 flex flex-row gap-2 sm:mt-8 sm:gap-3">
              <Link
                href="/ecosystem"
                className={cn(
                  buttonVariants({ size: "md" }),
                  "flex-1 sm:hidden",
                )}
              >
                Enter
              </Link>
              <Link
                href="/build"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "md" }),
                  "flex-1 sm:hidden",
                )}
              >
                Build With Us
              </Link>
              <Link
                href="/ecosystem"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "hidden sm:inline-flex sm:min-w-[168px]",
                )}
              >
                Enter
              </Link>
              <Link
                href="/build"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "hidden sm:inline-flex sm:min-w-[168px]",
                )}
              >
                Build With Us
              </Link>
            </div>
          </div>

          <div className="animate-omnqor-fade-up animate-delay-1 relative -mx-4 h-[220px] sm:-mx-0 sm:h-[420px] lg:h-[min(680px,calc(100svh-4.5rem))]">
            <HeroStage />
          </div>
        </div>
      </section>

      <BrandMarquee />

      <Section className="!py-10 sm:!py-20 lg:!py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xl font-semibold tracking-tight text-metallic sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            A software company building the core of what&apos;s next.
          </p>
          <div className="omnqor-rise-line mx-auto mt-4 h-px w-16 bg-omnqor-accent sm:mt-8" />
          <Link
            href="/about"
            className="mt-4 inline-block text-sm text-omnqor-accent hover:text-omnqor-accent-bright sm:mt-8"
          >
            About OMNQOR
          </Link>
        </div>
      </Section>

      <Section className="!py-0 border-y border-white/[0.06] bg-black">
        <div className="grid grid-cols-2 gap-0 lg:grid-cols-4">
          {ecosystemPillars.map((pillar, index) => (
            <Link
              key={pillar.id}
              href={`/ecosystem#${pillar.id}`}
              className="group border-t border-white/[0.08] px-3 py-4 transition-colors odd:border-r odd:border-white/[0.08] sm:px-6 sm:py-8 lg:border-t-0 lg:border-l lg:border-r-0 lg:border-white/[0.08] lg:py-10 first:lg:border-l-0 first:lg:pl-0 hover:bg-white/[0.02]"
            >
              <p className="font-mono text-[0.62rem] text-omnqor-accent">
                0{index + 1}
              </p>
              <h2 className="font-display mt-1.5 text-base font-semibold tracking-tight sm:mt-4 sm:text-2xl">
                {pillar.name.replace("OMNQOR ", "")}
              </h2>
            </Link>
          ))}
        </div>
      </Section>

      {projects.length > 0 ? (
        <Section>
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
            <h2 className="font-display text-xl font-semibold tracking-tight sm:text-3xl">
              Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-white/[0.08] bg-black/40 p-5 transition-colors hover:border-white/20 sm:p-8"
              >
                <Badge tone={project.isConcept ? "warning" : "accent"}>
                  {project.isConcept ? "Concept" : project.status}
                </Badge>
                <h3 className="font-display mt-3 text-lg font-semibold tracking-tight sm:mt-4 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm font-light text-omnqor-muted sm:mt-3">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <div className="relative overflow-hidden border border-white/[0.08] bg-black px-5 py-10 text-center sm:px-12 sm:py-20">
          <div className="omnqor-hero-atmosphere absolute inset-0 opacity-90" />
          <div className="omnqor-grid-bg absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-xl space-y-5 sm:space-y-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-4xl">
              Build with us.
            </h2>
            <div className="flex flex-row justify-center gap-2.5 sm:gap-3">
              <Link
                href="/build"
                className={cn(buttonVariants({ size: "lg" }), "flex-1 sm:flex-none")}
              >
                Apply
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "flex-1 sm:flex-none",
                )}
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
