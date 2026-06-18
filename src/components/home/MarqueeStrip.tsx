const items = [
  "Peak Chalet Estates",
  "Private Luxury Chalets",
  "Alpine Retreats",
  "Mountain Living",
  "Premium Escapes",
  "Unforgettable Stays",
];

const repeated = [...items, ...items];

export function MarqueeStrip() {
  return (
    <div className="bg-alpine-gold py-4 overflow-hidden" aria-hidden="true">
      <div className="marquee-inner select-none">
        {repeated.map((text, i) => (
          <span
            key={i}
            className={
              i % 2 === 0
                ? "px-10 text-forest-deep text-[11px] font-bold tracking-[0.22em] uppercase"
                : "px-3 text-forest-deep/50 text-[11px] font-bold"
            }
          >
            {i % 2 === 0 ? text : "·"}
          </span>
        ))}
      </div>
    </div>
  );
}
