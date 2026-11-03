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
    <section id={id} className={cn("py-20 sm:py-24 lg:py-28", className)}>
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
      <h2 className="font-display text-3xl font-semibold tracking-tight text-omnqor-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
          {description}
        </p>
      ) : null}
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
      <div className="omnqor-grid-bg absolute inset-0 opacity-80" />
      <div className="omnqor-shell relative py-20 sm:py-24 lg:py-28">
        {eyebrow ? (
          <p className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-omnqor-accent">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display max-w-4xl text-4xl font-semibold tracking-tight text-omnqor-text sm:text-5xl lg:text-6xl lg:leading-[1.05]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-omnqor-muted sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
