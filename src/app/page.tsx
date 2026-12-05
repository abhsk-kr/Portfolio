import Link from "next/link";
import { projects, promoProjects, eduProjects } from "@/data/projects";
import IntroOverlay from "@/components/intro-overlay";
import Marquee from "@/components/marquee";
import Reveal from "@/components/reveal";
import CountUp from "@/components/count-up";
import SectionHeading from "@/components/section-heading";
import ProjectsGallery from "@/components/projects-gallery";

const STATS = [
  { value: projects.length, pad: 2, label: "Video Projects" },
  { value: promoProjects.length, pad: 2, label: "Promotional Films" },
  { value: eduProjects.length, pad: 2, label: "Educational Films" },
];

const PROCESS = [
  { num: "01", title: "Concept & Storyboard" },
  { num: "02", title: "AI-Assisted Visuals" },
  { num: "03", title: "Editing, Voice & Motion" },
  { num: "04", title: "Quality & Delivery" },
];

export default function Home() {
  return (
    <>
      <IntroOverlay />

      {/* Hero */}
      <section className="relative grain overflow-hidden border-b border-[#111111]/10">
        <div className="aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] flex flex-col justify-end py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
              <div className="lg:col-span-9">
                <p className="label text-[#888884] mb-6 sm:mb-8 flex items-center gap-4 fade-up stagger-1">
                  <span className="inline-block h-px w-8 bg-[#111111]/25" />
                  AI Video Editor <span className="text-[#FF5630]">•</span> Motion Designer{" "}
                  <span className="text-[#FF5630]">•</span> Greater Noida, UP
                </p>
                <h1 className="display text-[clamp(3.2rem,11.5vw,10.5rem)] max-w-[1200px]">
                  <span className="reveal-line">
                    <span style={{ animationDelay: "0.05s" }}>I TURN IDEAS</span>
                  </span>
                  <span className="reveal-line">
                    <span style={{ animationDelay: "0.18s" }}>
                      INTO{" "}
                      <span className="relative inline-block text-[#FF5630]">
                        MOTION
                        <span className="text-[#111111]">.</span>
                      </span>
                    </span>
                  </span>
                </h1>
              </div>
              <div className="lg:col-span-3 lg:pb-4 fade-up stagger-3">
                <p className="text-[15px] sm:text-base leading-7 text-[#444441] max-w-sm">
                  AI-assisted video editing, cinematic storytelling, and motion design for educational experiences and brands.
                </p>
              </div>
            </div>

            <div className="mt-10 sm:mt-14 flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-[#111111]/10 pt-7 sm:pt-8 fade-up stagger-4">
              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                <Link href="/work" className="btn-primary">
                  Explore my work
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" />
                  </svg>
                </Link>
                <Link href="/process" className="btn-ghost">
                  About my process
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </Link>
              </div>
              <p className="font-display text-lg sm:text-xl tracking-[-0.02em] text-[#333330]">
                <span className="text-[#FF5630]">{projects.length}</span> projects. Two creative worlds.{" "}
                <span className="serif italic text-[1.15em]">One visual storyteller.</span>
              </p>
            </div>

            <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-[#111111]/10 fade-up stagger-5">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-5 sm:py-6 ${i < STATS.length - 1 ? "sm:border-r border-[#111111]/10" : ""} ${i > 0 ? "sm:pl-8" : ""}`}
                >
                  <p className="font-display text-3xl sm:text-4xl tracking-[-0.03em] text-[#111111]">
                    <CountUp to={stat.value} pad={stat.pad} />
                  </p>
                  <p className="mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#888884]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute right-5 sm:right-8 lg:right-12 top-28 sm:top-32 hidden md:flex items-center gap-3 text-[#888884]">
          <span className="label">Scroll</span>
          <span className="scroll-hint h-px w-10 bg-[#888884]/50" />
        </div>
      </section>

      <Marquee />

      {/* Selected work preview */}
      <section className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
          <SectionHeading
            eyebrow="Selected Work"
            title="SELECTED WORK."
            description="A collection of stories designed, generated, animated, and brought together through creative editing."
            dark
          />
          <ProjectsGallery list={projects.slice(0, 4)} dark featuredFirst />
          <Reveal variant="up" className="mt-14">
            <Link href="/work" className="btn-primary">
              View all {projects.length} projects
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process strip */}
      <section className="bg-[#F6F4EF] text-[#111111] border-b border-[#111111]/10">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10">
            <Reveal variant="clip" className="lg:col-span-7">
              <h2 className="display text-[clamp(2.2rem,6vw,4.4rem)]">
                BEHIND THE <span className="text-[#FF5630]">FRAMES.</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={100} className="lg:col-span-5 lg:pb-2">
              <p className="text-base leading-8 text-[#555552] max-w-xl">
                Technology accelerates the process. Creative decisions shape the result.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-0 border-t border-[#111111]/10">
            {PROCESS.map((step, i) => (
              <Reveal key={step.num} variant="up" delay={i * 90}>
                <div className={`py-7 px-0 sm:px-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l border-[#111111]/10" : ""}`}>
                  <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em] text-[#111111]/12 mb-4">
                    {step.num}
                  </p>
                  <h3 className="font-display text-xl leading-tight tracking-[-0.02em]">{step.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade" delay={120} className="mt-8">
            <Link href="/process" className="btn-ghost">
              See the full process
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#111111] text-[#F6F4EF] grain grain-dark overflow-hidden">
        <div className="aurora aurora-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <Reveal variant="up">
            <p className="label text-[#F6F4EF]/55 mb-6 flex items-center gap-4">
              <span className="inline-block h-px w-8 bg-[#F6F4EF]/25" />
              Contact
            </p>
          </Reveal>
          <h2 className="display text-[clamp(2.8rem,9vw,8rem)]">
            <span className="reveal-line"><span>HAVE A STORY</span></span>
            <span className="reveal-line"><span style={{ animationDelay: "0.12s" }}>TO <span className="text-[#FF5630]">TELL?</span></span></span>
          </h2>
          <Reveal variant="up" delay={160} className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-primary">
              Start a conversation
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" />
              </svg>
            </Link>
            <a href="mailto:meabhsk@gmail.com" className="btn-ghost text-[#F6F4EF] border-[#F6F4EF]/40">
              meabhsk@gmail.com
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
