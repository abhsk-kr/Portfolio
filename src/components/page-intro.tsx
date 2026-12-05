import Reveal from "@/components/reveal";

export default function PageIntro({
  eyebrow,
  title,
  accent,
  description,
  dark = false,
  meta,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  dark?: boolean;
  meta?: string;
}) {
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-[#111111] text-[#F6F4EF] grain grain-dark" : "bg-[#F6F4EF] text-[#111111]"} border-b ${dark ? "border-[#F6F4EF]/10" : "border-[#111111]/10"}`}>
      {dark && <div className="aurora aurora-dark" aria-hidden="true" />}
      <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-14 sm:pb-20">
        <Reveal variant="fade">
          <p className={`label mb-6 flex items-center gap-4 ${dark ? "text-[#F6F4EF]/55" : "text-[#888884]"}`}>
            <span className={`inline-block h-px w-8 ${dark ? "bg-[#F6F4EF]/30" : "bg-[#111111]/25"}`} />
            {eyebrow}
          </p>
        </Reveal>
        <h1 className="display text-[clamp(3rem,10vw,9rem)] max-w-[14ch]">
          <span className="reveal-line">
            <span style={{ animationDelay: "0.05s" }}>{title}</span>
          </span>
          {accent ? (
            <span className="reveal-line">
              <span style={{ animationDelay: "0.18s" }} className="text-[#FF5630]">
                {accent}
              </span>
            </span>
          ) : null}
        </h1>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal variant="up" delay={140} className="lg:col-span-7">
            <p className={`text-base sm:text-lg leading-8 max-w-2xl ${dark ? "text-[#F6F4EF]/68" : "text-[#555552]"}`}>
              {description}
            </p>
          </Reveal>
          {meta && (
            <Reveal variant="fade" delay={220} className="lg:col-span-5 lg:text-right">
              <p className={`label ${dark ? "text-[#F6F4EF]/40" : "text-[#888884]"}`}>{meta}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
