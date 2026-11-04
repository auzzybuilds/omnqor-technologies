import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  shell = true,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  shell?: boolean;
}) {
  return (
    <section id={id} className={cn("py-10 sm:py-20 lg:py-28", className)}>
      {shell ? <div className="omnqor-shell">{children}</div> : children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow ? (
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-omnqor-text sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
          {description}
        </p>
      ) : null}
      <div className="omnqor-rise-line h-px w-16 bg-omnqor-accent/70" />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="omnqor-hero-atmosphere absolute inset-0" />
      <div className="omnqor-grid-bg absolute inset-0" />
      <div className="omnqor-scan pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/40 to-transparent" />
      <div className="omnqor-shell relative py-12 sm:py-20 lg:py-28">
        {eyebrow ? (
          <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent sm:mb-5">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display max-w-4xl text-3xl font-semibold tracking-tight text-metallic sm:text-5xl lg:text-6xl lg:leading-[1.05]">
          {title}
        </h1>
        <div className="omnqor-rise-line mt-4 h-px w-16 bg-omnqor-accent/80 sm:mt-6" />
        <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-omnqor-muted sm:mt-6 sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
