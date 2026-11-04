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
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-black py-2.5 sm:py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black to-transparent sm:w-28" />
      <div className="omnqor-marquee flex w-max gap-7 whitespace-nowrap sm:gap-10">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display text-xs font-medium uppercase tracking-[0.24em] text-omnqor-subtle sm:text-sm sm:tracking-[0.28em]"
          >
            {item}
            <span className="ml-7 text-omnqor-accent sm:ml-10">◈</span>
          </span>
        ))}
      </div>
    </div>
  );
}
