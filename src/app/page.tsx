export const dynamic = "force-dynamic";
import Link from "next/link";
import { BrandMarquee } from "@/components/brand/marquee";
import { Magnetic } from "@/components/motion/magnetic";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { buttonVariants } from "@/components/ui/button";
import { brand, ecosystemPillars } from "@/lib/brand";
import { cn, getMetadataBase } from "@/lib/utils";

export default async function HomePage() {
  const origin = (await getMetadataBase()).origin;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: origin,
    description: brand.description,
    slogan: brand.tagline,
    logo: `${origin}/brand/omnqor-logo.jpg`,
    image: `${origin}/og.png`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />

      <section className="relative min-h-[100svh] overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(0,122,255,0.14),transparent_55%),linear-gradient(180deg,#000_0%,#030304_100%)]" />

        <div className="omnqor-shell relative z-10 grid min-h-[100svh] items-center gap-6 pb-12 pt-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-4 lg:pb-0 lg:pt-0">
          <div className="relative z-10 max-w-xl lg:py-16">
            <p className="animate-omnqor-fade-up font-display text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-omnqor-accent">
              Software company
            </p>
            <h1 className="animate-omnqor-fade-up animate-delay-1 mt-4">
              <span className="font-display block text-[clamp(2.8rem,9vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-metallic">
                OMNQOR
              </span>
              <span className="mt-4 block font-display text-[0.75rem] font-medium uppercase tracking-[0.22em] text-omnqor-silver sm:mt-5 sm:text-[clamp(1rem,2vw,1.25rem)]">
                {brand.tagline}
              </span>
            </h1>
            <p className="animate-omnqor-fade-up animate-delay-2 mt-5 max-w-md text-sm font-light leading-relaxed text-omnqor-muted sm:mt-6 sm:text-lg">
              People. Technology. Ideas. Built into what comes next.
            </p>
            <div className="animate-omnqor-fade-up animate-delay-3 mt-7 flex flex-row gap-2.5 sm:mt-9 sm:gap-3">
              <Magnetic>
                <Link
                  href="/ecosystem"
                  className={cn(buttonVariants({ size: "lg" }), "min-w-[148px]")}
                >
                  Enter
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "min-w-[148px]",
                  )}
                >
                  Contact
                </Link>
              </Magnetic>
            </div>
            <div className="mt-12 hidden items-center gap-3 text-[0.65rem] uppercase tracking-[0.28em] text-omnqor-subtle lg:flex">
              <span className="h-px w-10 bg-omnqor-accent/70" />
              Scroll
            </div>
          </div>

          <div className="relative z-0 mx-auto h-[340px] w-full max-w-[420px] sm:h-[480px] sm:max-w-none lg:h-[min(760px,calc(100svh-4.5rem))]">
            <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.22),transparent_68%)] blur-2xl" />
            <HeroCanvas />
          </div>
        </div>
      </section>

      <BrandMarquee />

      <section className="omnqor-shell py-16 sm:py-24">
        <GsapReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-2xl font-semibold tracking-tight text-metallic sm:text-4xl sm:leading-[1.15]">
              Engineering the core of what comes next.
            </p>
            <div className="mx-auto mt-5 h-px w-14 bg-omnqor-accent sm:mt-7" />
          </div>
        </GsapReveal>
      </section>

      <section className="border-y border-white/[0.06] bg-black/40">
        <div className="omnqor-shell py-14 sm:py-20">
          <GsapReveal>
            <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
                  Ecosystem
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Four pillars. One core.
                </h2>
              </div>
              <Link
                href="/ecosystem"
                className="text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
              >
                Explore ecosystem
              </Link>
            </div>
          </GsapReveal>

          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemPillars.map((pillar, index) => (
              <GsapReveal key={pillar.id} delay={index * 90} y={28}>
                <Link
                  href={`/ecosystem#${pillar.id}`}
                  className="group block border-t border-white/[0.08] py-6 transition-colors hover:border-omnqor-accent/50 sm:border-t-0 sm:border-l sm:border-white/[0.08] sm:px-5 sm:py-2 first:sm:border-l-0 lg:px-6"
                >
                  <p className="font-mono text-[0.65rem] text-omnqor-accent">
                    0{index + 1}
                  </p>
                  <h3 className="font-display mt-3 text-lg font-semibold tracking-tight transition-colors group-hover:text-white">
                    {pillar.name.replace("OMNQOR ", "")}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-omnqor-muted">
                    {pillar.summary}
                  </p>
                </Link>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="omnqor-shell py-16 sm:py-24">
        <GsapReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xl font-medium tracking-tight text-omnqor-silver sm:text-2xl">
              {brand.secondary}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <Link href="/about" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                  About OMNQOR
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/build" className={cn(buttonVariants({ size: "lg" }))}>
                  Build With Us
                </Link>
              </Magnetic>
            </div>
          </div>
        </GsapReveal>
      </section>
    </>
  );
}
