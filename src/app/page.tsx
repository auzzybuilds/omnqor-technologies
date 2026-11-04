export const dynamic = "force-dynamic";
import Link from "next/link";
import { Magnetic } from "@/components/motion/magnetic";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { VisionStage } from "@/components/home/vision-stage";
import { ProjectInquiryForm } from "@/components/home/project-inquiry-form";
import { buttonVariants } from "@/components/ui/button";
import {
  brand,
  solutions,
  technologyPillars,
} from "@/lib/brand";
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
    email: brand.supportEmail,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />

      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(0,122,255,0.16),transparent_52%),linear-gradient(180deg,#050505_0%,#050505_100%)]" />

        <div className="omnqor-shell relative z-10 grid min-h-[100svh] items-center gap-8 pb-14 pt-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 lg:pb-0 lg:pt-0">
          <div className="relative z-10 max-w-xl lg:py-20">
            <div className="animate-omnqor-fade-up mb-6 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/omnqor-mark.png"
                alt=""
                width={48}
                height={48}
                className="h-11 w-11 object-contain sm:h-12 sm:w-12"
                aria-hidden="true"
                draggable={false}
              />
              <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-omnqor-accent">
                Software &amp; AI
              </span>
            </div>

            <h1 className="animate-omnqor-fade-up animate-delay-1">
              <span className="font-display block text-[clamp(2.8rem,9vw,6.2rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">
                OMNQOR
              </span>
              <span className="mt-4 block font-display text-[0.8rem] font-medium tracking-[0.14em] text-omnqor-silver sm:mt-5 sm:text-[clamp(1.05rem,2vw,1.35rem)] sm:tracking-[0.08em]">
                {brand.tagline}
              </span>
            </h1>

            <p className="animate-omnqor-fade-up animate-delay-2 mt-5 max-w-md text-sm font-light leading-relaxed text-omnqor-muted sm:mt-6 sm:text-lg">
              {brand.secondary}
            </p>

            <div className="animate-omnqor-fade-up animate-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:gap-3">
              <Magnetic>
                <Link
                  href="/#technology"
                  className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
                >
                  Explore Our Technology
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "w-full sm:w-auto",
                  )}
                >
                  Build With OMNQOR
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="relative z-0 mx-auto h-[320px] w-full max-w-[400px] sm:h-[460px] sm:max-w-none lg:h-[min(720px,calc(100svh-5rem))]">
            <div className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.2),transparent_68%)] blur-3xl" />
            <HeroCanvas immersive />
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section
        id="technology"
        className="scroll-mt-24 border-b border-white/[0.06]"
      >
        <div className="omnqor-shell py-16 sm:py-24">
          <GsapReveal>
            <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
              Technology
            </p>
            <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Intelligence. Engineered.
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-omnqor-muted sm:text-lg">
              Software engineering, AI systems, automation, and digital
              infrastructure—designed with precision and built to endure.
            </p>
          </GsapReveal>

          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {technologyPillars.map((item, index) => (
              <GsapReveal key={item.id} delay={index * 70} y={24}>
                <article className="group h-full border border-white/[0.08] bg-white/[0.02] p-6 transition-[border-color,background] duration-300 hover:border-omnqor-accent/40 hover:bg-white/[0.035] sm:p-7">
                  <p className="font-mono text-[0.65rem] text-omnqor-accent">
                    0{index + 1}
                  </p>
                  <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-omnqor-muted">
                    {item.summary}
                  </p>
                </article>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section
        id="solutions"
        className="scroll-mt-24 border-b border-white/[0.06] bg-black/40"
      >
        <div className="omnqor-shell py-16 sm:py-24">
          <GsapReveal>
            <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
              Solutions
            </p>
            <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Capabilities for ambitious teams
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-omnqor-muted sm:text-lg">
              Modular ways we partner with businesses—presented as capabilities,
              not fabricated product lines or claims.
            </p>
          </GsapReveal>

          <div className="mt-12 space-y-0 sm:mt-16">
            {solutions.map((item, index) => (
              <GsapReveal key={item.id} delay={index * 60}>
                <article className="grid gap-3 border-t border-white/[0.1] py-8 last:border-b sm:grid-cols-[140px_1fr] sm:gap-10 sm:py-12 lg:grid-cols-[160px_1fr_1.2fr]">
                  <p className="font-mono text-xs text-omnqor-accent">
                    0{index + 1}
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-omnqor-muted sm:text-base">
                    {item.summary}
                  </p>
                </article>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section
        id="vision"
        className="scroll-mt-24 border-b border-white/[0.06]"
      >
        <div className="omnqor-shell py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <GsapReveal>
              <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
                Vision
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                Build Beyond Today.
              </h2>
              <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-omnqor-muted sm:text-lg">
                Systems, ideas, and technology working as one network—designed
                so intelligence compounds instead of fragmenting.
              </p>
            </GsapReveal>
            <VisionStage />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-b border-white/[0.06] bg-black/50"
      >
        <div className="omnqor-shell py-16 sm:py-24">
          <GsapReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
                About
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Purposeful technology. Long-term value.
              </h2>
              <p className="mt-6 text-sm font-light leading-relaxed text-omnqor-muted sm:text-lg">
                OMNQOR is a forward-thinking software and AI company focused on
                building purposeful technology, solving complex problems, and
                creating meaningful long-term value—without the noise of empty
                claims.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex text-sm text-omnqor-accent hover:text-omnqor-accent-bright"
              >
                Learn more about OMNQOR
              </Link>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24">
        <div className="omnqor-shell py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <GsapReveal>
              <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-omnqor-accent">
                Contact
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                What are we building next?
              </h2>
              <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-omnqor-muted sm:text-lg">
                Share a clear project brief. We review every thoughtful inquiry.
              </p>
              <a
                href={`mailto:${brand.supportEmail}`}
                className="mt-6 inline-flex text-omnqor-accent hover:text-omnqor-accent-bright"
              >
                {brand.supportEmail}
              </a>
              <p className="mt-2 text-xs text-omnqor-subtle">
                Phone placeholder for replacement: {brand.supportPhone}
              </p>
            </GsapReveal>
            <GsapReveal delay={80}>
              <div className="relative border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/50 to-transparent" />
                <ProjectInquiryForm />
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>
    </>
  );
}
