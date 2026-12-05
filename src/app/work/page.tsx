import type { Metadata } from "next";
import { projects } from "@/data/projects";
import PageIntro from "@/components/page-intro";
import ProjectsGallery from "@/components/projects-gallery";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "A collection of educational and promotional films designed, generated, animated, and edited by Abhishek Kumar.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="Selected Work"
        title="SELECTED"
        accent="WORK."
        description="A collection of stories designed, generated, animated, and brought together through creative editing. Filter by promotional or educational films."
        dark
        meta={`${projects.length} projects`}
      />
      <section className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative border-b border-[#F6F4EF]/10">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <ProjectsGallery list={projects} dark showFilter featuredFirst />
        </div>
      </section>
    </>
  );
}
