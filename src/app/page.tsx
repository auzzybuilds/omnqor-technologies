export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/brand/hero-visual";
import { BrandMarquee } from "@/components/brand/marquee";
import { EcosystemPanel } from "@/components/home/ecosystem-panel";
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
        <div className="omnqor-grid-bg absolute inset-0" />
        <div className="omnqor-scan pointer-events-none absolute inset-0" />

        <div className="omnqor-shell relative py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-5xl text-center">
            <div className="animate-omnqor-fade-up inline-flex items-center gap-3 rounded-sm border border-white/10 bg-white/[0.02] px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-omnqor-accent shadow-[0_0_12px_rgba(0,122,255,0.8)]" />
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-omnqor-silver">
                Software company · Innovation ecosystem
              </p>
            </div>

            <div className="animate-omnqor-fade-up animate-delay-1 mt-8 sm:mt-10">
              <h1 className="sr-only">{brand.tagline}</h1>
              <HeroVisual />
            </div>

            <p className="animate-omnqor-fade-up animate-delay-2 mx-auto mt-8 max-w-2xl text-[1.05rem] font-light leading-relaxed text-omnqor-muted sm:mt-10 sm:text-xl">
              We bring exceptional people, emerging technologies, and ambitious
              ideas together to engineer what comes next.
            </p>

            <div className="animate-omnqor-fade-up animate-delay-3 mt-9 flex flex-col items-stretch justify-center gap-3 sm:mt-11 sm:flex-row sm:items-center">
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

          <div className="animate-omnqor-fade-up animate-delay-4 mt-14 grid gap-3 sm:mt-16 sm:grid-cols-3 lg:mt-20">
            {[
              {
                label: "Build",
                copy: "Engineer software, platforms, and systems that create lasting value.",
              },
              {
                label: "Collaborate",
                copy: "Connect developers, founders, and teams around shared technical goals.",
              },
              {
                label: "Launch",
                copy: "Turn strong ideas into products and ventures with structure and ambition.",
              },
            ].map((item, index) => (
              <div
                key={item.label}
                className="relative overflow-hidden border border-white/[0.08] bg-black/35 p-5 sm:p-6"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/50 to-transparent" />
                <p className="font-mono text-[0.65rem] text-omnqor-accent">
                  0{index + 1}
                </p>
                <p className="font-display mt-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-omnqor-silver">
                  {item.label}
                </p>
                <p className="mt-3 text-sm font-light leading-relaxed text-omnqor-muted">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandMarquee />

      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
              Purpose
            </p>
            <h2 className="font-display mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.04]">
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
              We are building a technology company and innovation ecosystem:
              engineering products, forming teams, and creating the foundation
              for collaboration across Network, Labs, Ventures, and Systems.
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
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                index: "01",
                title: "Engineering",
                body: "Serious software craft—architecture, reliability, and systems thinking as the foundation of every product we ship.",
              },
              {
                index: "02",
                title: "Intelligence",
                body: "Collective strength: skilled people, shared knowledge, and clear decisions around hard technical problems.",
              },
              {
                index: "03",
                title: "Innovation",
                body: "Space to experiment, form teams, and turn strong ideas into products and ventures with discipline.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="group relative min-h-[240px] overflow-hidden border border-white/[0.08] bg-[linear-gradient(180deg,rgba(16,16,20,0.8),rgba(0,0,0,0.7))] p-7 transition-colors hover:border-omnqor-accent/35"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-omnqor-accent/0 blur-2xl transition-colors group-hover:bg-omnqor-accent/15" />
                <p className="font-mono text-xs tracking-wider text-omnqor-accent">
                  {item.index}
                </p>
                <h3 className="font-display mt-8 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-omnqor-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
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
        <SectionHeading
          eyebrow="Focus"
          title="What OMNQOR is building"
          description="Our work spans products, collaboration, research, and venture creation."
        />
        <div className="grid gap-3 md:grid-cols-2">
          {[
            "Software products, platforms, and technical systems",
            "A network for developers and technical professionals to collaborate",
            "Labs for experimentation, research, and engineering",
            "Pathways for technical founders to launch and grow ventures",
          ].map((item, i) => (
            <div
              key={item}
              className="flex items-start gap-4 border border-white/[0.08] bg-black/30 px-5 py-5"
            >
              <span className="font-mono text-xs text-omnqor-accent pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-base font-medium tracking-tight text-omnqor-silver sm:text-lg">
                {item}
              </p>
            </div>
          ))}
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
                  className="relative flex h-48 items-end border-b border-white/[0.06] bg-[radial-gradient(circle_at_20%_15%,rgba(0,122,255,0.32),transparent_42%),linear-gradient(160deg,#101014_0%,#000_70%)] p-6"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px]" />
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
