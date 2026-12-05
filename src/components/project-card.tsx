"use client";

import type { MouseEvent } from "react";
import type { Project } from "@/data/projects";

function ProjectPlaceholder({ project, dark = false }: { project: Project; dark?: boolean }) {
  const n = project.id.split("-")[1];
  return (
    <div
      className={`project-thumb absolute inset-0 flex items-end justify-between p-5 sm:p-7 ${
        dark ? "bg-[#1a1a1a] text-[#F6F4EF]" : "bg-[#EAE7E0] text-[#111111]"
      }`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-6 -top-10 font-display text-[28vw] sm:text-[18vw] lg:text-[12vw] leading-none tracking-[-0.05em]"
          style={{ color: dark ? "rgba(246,244,239,0.04)" : "rgba(17,17,17,0.04)" }}
        >
          {n}
        </div>
        <div
          className="absolute inset-0"
          style={{
            background: dark
              ? "radial-gradient(ellipse 70% 60% at 70% 30%, rgba(255,86,48,0.12), transparent 70%)"
              : "radial-gradient(ellipse 70% 60% at 70% 30%, rgba(255,86,48,0.07), transparent 70%)",
          }}
        />
        <div
          className={`absolute left-5 top-5 sm:left-7 sm:top-7 h-10 w-10 border ${dark ? "border-[#F6F4EF]/15" : "border-[#111111]/10"}`}
        />
        <div
          className={`absolute right-5 bottom-5 sm:right-7 sm:bottom-7 h-10 w-10 border ${dark ? "border-[#F6F4EF]/15" : "border-[#111111]/10"}`}
        />
      </div>
      <div className="relative z-10 flex w-full items-end justify-between gap-4">
        <div>
          <p className={`label mb-3 ${dark ? "text-[#F6F4EF]/50" : "text-[#111111]/45"}`}>
            {project.category === "promotional" ? "Promotional Film" : "Educational Film"}
          </p>
          <p className="font-display text-xl sm:text-2xl tracking-[-0.03em]">{project.title}</p>
        </div>
        <div
          className={`play-pill flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border ${
            dark ? "border-[#F6F4EF]/30 text-[#F6F4EF]" : "border-[#111111]/25 text-[#111111]"
          }`}
          aria-hidden="true"
        >
          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" className="ml-1">
            <path d="M1 1.5L15 9L1 16.5V1.5Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ProjectThumb({ project, dark = false }: { project: Project; dark?: boolean }) {
  if (project.thumbnailUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.thumbnailUrl}
        alt={project.title}
        className="project-thumb absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
    );
  }
  return <ProjectPlaceholder project={project} dark={dark} />;
}

export default function ProjectCard({
  project,
  onOpen,
  dark = false,
  size = "default",
  index = 0,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  dark?: boolean;
  size?: "default" | "featured";
  index?: number;
}) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className={`project-card spotlight-card group reveal-card ${size === "featured" ? "md:col-span-2" : ""}`}
      onMouseMove={onMove}
      style={{ animationDelay: `${Math.min(index, 6) * 90}ms` }}
    >
      <button
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`Open project ${project.id}: ${project.title}`}
      >
        <div
          className={`relative overflow-hidden ${size === "featured" ? "aspect-[16/8.5]" : "aspect-[16/10]"} ${dark ? "bg-[#1a1a1a]" : "bg-[#EAE7E0]"}`}
        >
          <ProjectThumb project={project} dark={dark} />
          <div className="absolute inset-0 bg-[#111111]/0 transition-colors duration-500 group-hover:bg-[#111111]/10" />
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <span className={`label ${dark ? "text-[#F6F4EF]/70" : "text-[#111111]/60"} bg-transparent`}>
              {project.sourceVideoUrl ? "Ready to watch" : "Link pending"}
            </span>
          </div>
          <div className="project-glow" aria-hidden="true" />
        </div>
        <div className="flex items-start justify-between gap-4 pt-4 sm:pt-5">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className={`project-index font-display text-sm ${dark ? "text-[#F6F4EF]/55" : "text-[#111111]/45"}`}>
                {project.id}
              </span>
              <span className={`h-px w-5 ${dark ? "bg-[#F6F4EF]/20" : "bg-[#111111]/15"}`} />
              <span className={`label ${dark ? "text-[#F6F4EF]/45" : "text-[#888884]"}`}>
                {project.category === "promotional" ? "Promo" : "Educational"}
              </span>
            </div>
            <h3
              className={`font-display text-[1.6rem] sm:text-[2rem] leading-[0.95] tracking-[-0.03em] ${dark ? "text-[#F6F4EF]" : "text-[#111111]"}`}
            >
              {project.title}
            </h3>
            <p className={`mt-3 text-sm leading-6 max-w-xl ${dark ? "text-[#F6F4EF]/62" : "text-[#666663]"}`}>
              {project.description}
            </p>
          </div>
          <div className={`project-arrow mt-1 shrink-0 ${dark ? "text-[#F6F4EF]/60" : "text-[#111111]/50"}`} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </div>
        </div>
        <div
          className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-[0.08em] uppercase ${dark ? "text-[#F6F4EF]/45" : "text-[#888884]"}`}
        >
          <span>{project.duration}</span>
          <span>{project.subjectOrProduct}</span>
          <span>{project.year || "Year TBD"}</span>
        </div>
      </button>
    </article>
  );
}
