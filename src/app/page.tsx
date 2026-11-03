export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroStage } from "@/components/brand/hero-stage";
import { BrandMarquee } from "@/components/brand/marquee";
import { CapabilityRail } from "@/components/home/capability-rail";
import { EcosystemPanel } from "@/components/home/ecosystem-panel";
import { SystemConsole } from "@/components/home/system-console";
import { Section, SectionHeading } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { brand } from "@/lib/brand";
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
            <p className="animate-omnqor-fade-up font-display text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-omnqor-accent">
              Software company
            </p>

            <h1 className="animate-omnqor-fade-up animate-delay-1 mt-4">
              <span className="font-display block text-[clamp(3rem,8.5vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-metallic">
                OMNQOR
              </span>
              <span className="mt-3 block font-display text-[clamp(1rem,2.4vw,1.35rem)] font-medium uppercase tracking-[0.22em] text-omnqor-silver">
                {brand.tagline}
              </span>
            </h1>

            <p className="animate-omnqor-fade-up animate-delay-2 mt-5 max-w-md text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
              We unite exceptional people, emerging technology, and ambitious
              ideas to engineer products, platforms, and ventures.
            </p>

            <div className="animate-omnqor-fade-up animate-delay-3 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ecosystem"
                className={cn(buttonVariants({ size: "lg" }), "sm:min-w-[168px]")}
              >
                Explore OMNQOR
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

            <div className="animate-omnqor-fade-up animate-delay-4 mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.08] pt-5 text-[0.72rem] uppercase tracking-[0.18em] text-omnqor-subtle">
              <span>Build</span>
              <span className="text-omnqor-accent">◈</span>
              <span>Collaborate</span>
              <span className="text-omnqor-accent">◈</span>
              <span>Launch</span>
            </div>
          </div>

          <div className="animate-omnqor-fade-up animate-delay-2 relative -mx-4 h-[480px] sm:-mx-0 sm:h-[540px] lg:h-[min(680px,calc(100svh-4.5rem))]">
            <HeroStage />
          </div>
        </div>
      </section>

      <BrandMarquee />

      <Section className="!pt-16 !pb-10 sm:!pt-20">
        <SystemConsole />
      </Section>

      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
              Purpose
            </p>
            <h2 className="font-display mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              <span className="text-metallic">Built for what</span>
              <span className="mt-2 block text-omnqor-muted">comes next.</span>
            </h2>
            <div className="omnqor-rise-line mt-6 h-px w-20 bg-omnqor-accent" />
          </div>
          <div className="space-y-5 text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
            <p>
              OMNQOR exists to unite talented people, powerful technology, and
              ambitious ideas—so we can build software, products, and ventures
              that would be impossible alone.
            </p>
            <p>
              We are a technology company and innovation ecosystem: engineering
              products, forming teams, and creating the foundation for
              collaboration across Network, Labs, Ventures, and Systems.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
            >
              About OMNQOR
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </Section>

      <Section className="border-y border-white/[0.06] bg-black" shell={false}>
        <div className="omnqor-shell">
          <SectionHeading
            eyebrow="How we work"
            title="Engineering. Intelligence. Innovation."
            description="The operating standard behind every product, team, and venture."
          />
          <CapabilityRail />
        </div>
      </Section>

      <Section>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Ecosystem"
            title="Four pillars. One company."
            description="Network, Labs, Ventures, and Systems—each advancing a different part of the OMNQOR mission."
          />
          <Link
            href="/ecosystem"
            className="mb-12 inline-flex shrink-0 items-center gap-2 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
          >
            Full ecosystem
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <EcosystemPanel />
      </Section>

      <Section className="border-y border-white/[0.06] bg-omnqor-elevated/40">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Focus"
              title="What OMNQOR is building"
              description="Products, collaboration, research, and venture creation—under one roof."
            />
          </div>
          <div className="space-y-0">
            {[
              "Software products, platforms, and technical systems",
              "A network for developers and technical professionals to collaborate",
              "Labs for experimentation, research, and engineering",
              "Pathways for technical founders to launch and grow ventures",
            ].map((item, i) => (
              <div
                key={item}
                className="group flex items-start gap-5 border-t border-white/[0.08] py-6 transition-colors last:border-b last:border-white/[0.08] hover:bg-white/[0.015]"
              >
                <span className="font-mono text-xs text-omnqor-accent pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display text-lg font-medium tracking-tight text-omnqor-silver sm:text-xl">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Products and platforms in progress"
            description="Work from OMNQOR Systems—concepts and builds, clearly labeled by status."
          />
          <Link
            href="/projects"
            className="mb-12 inline-flex shrink-0 items-center gap-2 text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
          >
            View projects
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="border border-dashed border-white/15 px-6 py-14 text-center">
            <h3 className="font-display text-xl font-semibold">
              Projects coming soon
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-omnqor-muted">
              OMNQOR Systems is building. Public product pages will appear here
              as releases and open concepts are ready to share.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group overflow-hidden border border-white/[0.08] bg-black/40 transition-colors hover:border-white/20"
              >
                <div
                  className="relative flex h-52 items-end overflow-hidden border-b border-white/[0.06] p-6"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(0,122,255,0.38),transparent_42%),linear-gradient(160deg,#101014_0%,#000_72%)]" />
                  <div className="omnqor-circuit-mesh absolute inset-0 opacity-40" />
                  <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-omnqor-accent/30 opacity-60 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute right-10 top-10 h-8 w-8 rounded-full bg-omnqor-accent/20 blur-md" />
                  <span className="relative font-display text-[0.65rem] tracking-[0.22em] text-omnqor-subtle">
                    OMNQOR SYSTEMS
                  </span>
                </div>
                <div className="p-6 sm:p-8">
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
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section>
        <div className="relative overflow-hidden border border-white/[0.08] bg-black">
          <div className="omnqor-hero-atmosphere absolute inset-0 opacity-95" />
          <div className="omnqor-grid-bg absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/60 to-transparent" />
          <div className="relative grid gap-10 px-6 py-16 sm:px-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-20">
            <div className="space-y-7">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
                Build with us
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
                Help build the core of what&apos;s next.
              </h2>
              <p className="max-w-xl text-base font-light text-omnqor-muted sm:text-lg">
                Engineers, designers, founders, and operators—if you want to
                build products, shape the ecosystem, or launch something
                ambitious with OMNQOR, we want to hear from you.
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Link
                  href="/build"
                  className={cn(buttonVariants({ size: "lg" }))}
                >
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
            <div className="flex flex-col justify-end gap-4 border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {[
                "Engineer products with high standards",
                "Collaborate across Network and Labs",
                "Help launch ventures from strong ideas",
              ].map((line) => (
                <p
                  key={line}
                  className="border-l border-omnqor-accent/50 pl-4 text-sm text-omnqor-muted"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
