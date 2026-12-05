import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "The Creative Toolkit",
  description: "AI-assisted production combined with storytelling, design judgement, motion graphics, and meticulous post-production.",
};

const GROUPS = [
  {
    num: "01",
    title: "AI Video Generation & Animation",
    note: "Confirmed tools used across showcased projects.",
    items: ["MiniMax", "Google AI Studio", "AI-assisted animation workflows"],
  },
  {
    num: "02",
    title: "AI Voice Generation",
    note: "Confirmed narration / voice workflow.",
    items: ["ElevenLabs", "AI voice generation & timing"],
  },
  {
    num: "03",
    title: "Editing & Post-Production",
    note: "End-to-end finishing handled by Abhishek (specific software to be confirmed).",
    items: [
      "Video editing & pacing",
      "Motion graphics",
      "Compositing & visual consistency",
      "Sound sync & final delivery",
    ],
  },
  {
    num: "04",
    title: "Creative Direction",
    note: "The human layer behind every AI-assisted frame.",
    items: [
      "Storyboarding & visual planning",
      "Prompt engineering",
      "Scene design & animation direction",
      "Quality control & revisions",
    ],
  },
];

export default function ToolkitPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Creative Toolkit"
        title="THE CREATIVE"
        accent="TOOLKIT."
        description="Combining AI-assisted production with storytelling, design judgement, motion graphics, and meticulous post-production."
        meta="Tools & craft"
      />
      <section className="bg-[#F6F4EF] text-[#111111]">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[#111111]/10">
            {GROUPS.map((group, i) => (
              <Reveal key={group.num} variant={i % 2 === 0 ? "left" : "right"} delay={i * 80}>
                <div
                  className={`py-8 sm:py-10 ${i % 2 === 0 ? "md:pr-10 md:border-r border-[#111111]/10" : "md:pl-10"} ${i < 2 ? "border-b border-[#111111]/10" : ""} ${i === 2 ? "border-b md:border-b-0 border-[#111111]/10" : ""}`}
                >
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className="font-display text-sm text-[#FF5630]">{group.num}</span>
                    <h2 className="font-display text-2xl sm:text-3xl tracking-[-0.02em] leading-none">{group.title}</h2>
                  </div>
                  <p className="text-sm text-[#777774] leading-6 mb-6 max-w-md">{group.note}</p>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] text-[#333330]">
                        <span className="mt-[9px] h-px w-4 bg-[#FF5630]/70 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade" className="mt-8">
            <p className="text-xs leading-6 text-[#888884] max-w-3xl">
              Confirmed tools shown: MiniMax, Google AI Studio, and ElevenLabs. Editing software/model versions can be added when confirmed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
