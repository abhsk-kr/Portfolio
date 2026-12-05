import type { Metadata } from "next";
import { promoProjects } from "@/data/projects";
import PageIntro from "@/components/page-intro";
import ProjectsGallery from "@/components/projects-gallery";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Promotional Films",
  description: "Promotional films combining strong visual storytelling, motion graphics, sound, and modern AI-assisted production workflows.",
};

export default function PromoPage() {
  return (
    <>
      <PageIntro
        eyebrow="01 / Promotional Films"
        title="MADE TO CAPTURE"
        accent="ATTENTION."
        description="Promotional films combining strong visual storytelling, motion graphics, sound, and modern AI-assisted production workflows."
        meta="2–3 min each (approx.)"
      />
      <section className="bg-[#F6F4EF] text-[#111111]">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <ProjectsGallery list={promoProjects} featuredFirst />
          <Reveal variant="up" className="mt-14 sm:mt-18 pt-8 border-t border-[#111111]/10">
            <p className="text-sm text-[#666663] max-w-2xl leading-7">
              Each promotional film includes a dedicated detail view for creative objective, editing approach, tools used, contribution, and organisation attribution.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
