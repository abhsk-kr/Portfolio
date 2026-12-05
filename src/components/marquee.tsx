const ITEMS = [
  "AI Video Editing",
  "Motion Design",
  "Educational Storytelling",
  "Promotional Films",
  "Visual Direction",
  "Post-Production",
];

export default function Marquee({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`marquee relative overflow-hidden border-y py-4 ${
        dark ? "border-[#F6F4EF]/10 bg-[#111111]" : "border-[#111111]/10 bg-[#F6F4EF]"
      }`}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 px-4">
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-8">
                <span
                  className={`font-display text-sm sm:text-base tracking-[0.08em] uppercase whitespace-nowrap ${
                    dark ? "text-[#F6F4EF]/70" : "text-[#111111]/70"
                  }`}
                >
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5630] shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
