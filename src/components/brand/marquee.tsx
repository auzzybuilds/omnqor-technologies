export function BrandMarquee() {
  const items = [
    "Engineering",
    "Intelligence",
    "Innovation",
    "Network",
    "Labs",
    "Ventures",
    "Systems",
    "Together",
  ];
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-black py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent sm:w-28" />
      <div className="omnqor-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display text-sm font-medium uppercase tracking-[0.28em] text-omnqor-subtle"
          >
            {item}
            <span className="ml-10 text-omnqor-accent">◈</span>
          </span>
        ))}
      </div>
    </div>
  );
}
