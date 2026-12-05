import type { Metadata } from "next";
import { eduProjects } from "@/data/projects";
import PageIntro from "@/components/page-intro";
import ProjectsGallery from "@/components/projects-gallery";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Educational Films",
  description: "Complex concepts transformed into engaging, understandable, visually compelling learning experiences.",
};

export default function EducationalPage() {
  return (
    <>
      <PageIntro
        eyebrow="02 / Educational Films"
        title="MAKING KNOWLEDGE"
        accent="MOVE."
        description="Complex concepts transformed into engaging, understandable, visually compelling learning experiences."
        dark
        meta="5–6 min each (approx.)"
      />
      <section className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <ProjectsGallery list={eduProjects} dark featuredFirst />
          <Reveal variant="up" className="mt-14 sm:mt-18 pt-8 border-t border-[#F6F4EF]/10">
            <p className="text-sm text-[#F6F4EF]/62 max-w-2xl leading-7">
              Educational films are presented with the same cinematic care as promotional work — with space for subject, learner level, workflow, contribution, and verified tool credits.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
