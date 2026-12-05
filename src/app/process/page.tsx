import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Behind the Frames",
  description: "The process behind every film: concept and storyboard, AI-assisted visual production, editing and motion, and quality control.",
};

const STEPS = [
  {
    num: "01",
    title: "Concept & Storyboard",
    text: "Narrative development, educational objectives, visual planning, reference selection, and storyboard preparation.",
  },
  {
    num: "02",
    title: "AI-Assisted Visual Production",
    text: "Asset creation, image-to-video generation, AI model selection, visual consistency, shot development, and iterative refinement.",
  },
  {
    num: "03",
    title: "Editing, Voice & Motion",
    text: "Video editing, motion graphics, narration, voice generation, transitions, compositing, audio synchronisation, and pacing.",
  },
  {
    num: "04",
    title: "Quality Control & Delivery",
    text: "Visual continuity, accuracy checks, audio polish, final revisions, and export optimisation.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageIntro
        eyebrow="Behind the Frames"
        title="BEHIND THE"
        accent="FRAMES."
        description="Technology accelerates the process. Creative decisions shape the result."
        dark
        meta="A four-stage workflow"
      />
      <section className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-0 border-t border-[#F6F4EF]/10">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} variant="up" delay={i * 100}>
                <div
                  className={`h-full py-8 sm:py-10 ${i < 3 ? "xl:border-r xl:border-[#F6F4EF]/10" : ""} ${i < 2 ? "md:border-b xl:border-b-0 border-[#F6F4EF]/10" : ""} ${i === 2 ? "md:border-b-0 border-b xl:border-b-0 border-[#F6F4EF]/10" : ""} ${i % 2 === 0 ? "md:pr-8 md:border-r xl:border-r-[#F6F4EF]/10 md:border-[#F6F4EF]/10" : "md:pl-8 xl:pl-8"} xl:px-8 xl:first:pl-0 xl:last:pr-0`}
                >
                  <p className="font-display text-[3.5rem] sm:text-[4.5rem] leading-none tracking-[-0.04em] text-[#F6F4EF]/10 mb-6">
                    {step.num}
                  </p>
                  <h2 className="font-display text-2xl sm:text-[1.7rem] leading-[1.05] tracking-[-0.02em] mb-4 max-w-[14ch]">
                    {step.title}
                  </h2>
                  <p className="text-[15px] leading-7 text-[#F6F4EF]/62 max-w-sm">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
