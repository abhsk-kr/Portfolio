import Reveal from "@/components/reveal";

export default function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-16">
      <div className="lg:col-span-7">
        <Reveal variant="fade">
          <p className={`label mb-5 flex items-center gap-4 ${dark ? "text-[#F6F4EF]/55" : "text-[#888884]"}`}>
            <span className={`inline-block h-px w-8 ${dark ? "bg-[#F6F4EF]/30" : "bg-[#111111]/25"}`} />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal variant="clip">
          <h2 className={`display text-[clamp(2.6rem,8vw,6.6rem)] ${dark ? "text-[#F6F4EF]" : "text-[#111111]"}`}>
            {title}
            {titleAccent ? <span className="text-[#FF5630]"> {titleAccent}</span> : null}
          </h2>
        </Reveal>
      </div>
      <div className="lg:col-span-5 lg:pb-3">
        <Reveal variant="up" delay={120}>
          <p className={`text-base sm:text-lg leading-8 max-w-xl ${dark ? "text-[#F6F4EF]/68" : "text-[#555552]"}`}>
            {description}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
