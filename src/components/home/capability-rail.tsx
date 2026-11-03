const CAPABILITIES = [
  {
    index: "01",
    title: "Engineering",
    body: "Architecture, reliability, and systems thinking as the foundation of every product we ship.",
  },
  {
    index: "02",
    title: "Intelligence",
    body: "Skilled people, shared knowledge, and clear decisions around hard technical problems.",
  },
  {
    index: "03",
    title: "Innovation",
    body: "Room to experiment, form teams, and turn strong ideas into products with discipline.",
  },
] as const;

export function CapabilityRail() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-[1.15rem] top-3 bottom-3 hidden w-px bg-gradient-to-b from-omnqor-accent/60 via-white/15 to-transparent md:block" />
      <div className="grid gap-0 md:grid-cols-3">
        {CAPABILITIES.map((item, i) => (
          <article
            key={item.title}
            className="group relative border-t border-white/[0.08] py-10 pr-6 md:border-t-0 md:border-l md:border-white/[0.08] md:pl-10 md:pr-8 first:md:border-l-0 first:md:pl-0"
          >
            <div className="mb-6 flex items-center gap-3 md:mb-8">
              <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-omnqor-accent/40 bg-black font-mono text-[0.65rem] text-omnqor-accent shadow-[0_0_20px_rgba(0,122,255,0.2)]">
                {item.index}
              </span>
              {i < CAPABILITIES.length - 1 ? (
                <span className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent md:block" />
              ) : null}
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
              {item.title}
            </h3>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-omnqor-muted">
              {item.body}
            </p>
            <div className="omnqor-rise-line mt-8 h-px w-12 origin-left bg-omnqor-accent/70 transition-all duration-500 group-hover:w-20" />
          </article>
        ))}
      </div>
    </div>
  );
}
