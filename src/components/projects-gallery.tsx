"use client";

import { useCallback, useMemo, useState } from "react";
import { projects, promoProjects, eduProjects, type Project, type ProjectCategory } from "@/data/projects";
import ProjectCard from "@/components/project-card";
import VideoModal from "@/components/video-modal";

type Filter = "all" | ProjectCategory;

export default function ProjectsGallery({
  list,
  dark = false,
  showFilter = false,
  featuredFirst = false,
}: {
  list: Project[];
  dark?: boolean;
  showFilter?: boolean;
  featuredFirst?: boolean;
}) {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (!showFilter || activeFilter === "all") return list;
    return list.filter((p) => p.category === activeFilter);
  }, [activeFilter, list, showFilter]);

  const openProject = useCallback((p: Project) => setSelected(p), []);
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <>
      {showFilter && (
        <div
          className={`flex flex-wrap gap-x-6 gap-y-2 mb-10 sm:mb-14 border-b pb-5 ${
            dark ? "border-[#F6F4EF]/10" : "border-[#111111]/10"
          }`}
        >
          {(
            [
              { key: "all", label: "All Projects" },
              { key: "promotional", label: "Promotional Films" },
              { key: "educational", label: "Educational Films" },
            ] as { key: Filter; label: string }[]
          ).map((f) => (
            <button
              key={f.key}
              className={`filter-btn ${dark ? "filter-btn-light" : ""}`}
              data-active={activeFilter === f.key}
              onClick={() => setActiveFilter(f.key)}
              aria-pressed={activeFilter === f.key}
            >
              {f.label}
              <span className={`ml-2 text-[10px] ${dark ? "text-[#F6F4EF]/35" : "text-[#111111]/35"}`}>
                {f.key === "all" ? projects.length : f.key === "promotional" ? promoProjects.length : eduProjects.length}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={openProject}
            dark={dark}
            index={index}
            size={featuredFirst && index === 0 ? "featured" : "default"}
          />
        ))}
      </div>

      {selected && <VideoModal project={selected} onClose={closeProject} />}
    </>
  );
}
