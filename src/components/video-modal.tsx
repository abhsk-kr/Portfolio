"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

function MetaRow({ label, value }: { label: string; value: string }) {
  if (!value || value === "—") return null;
  return (
    <div className="flex gap-4 py-3 border-b border-[#111111]/10 text-sm">
      <span className="w-32 shrink-0 text-[#888884]">{label}</span>
      <span className="text-[#111111]">{value}</span>
    </div>
  );
}

export default function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const meta = [
    { label: "Category", value: project.category === "promotional" ? "Promotional Film" : "Educational Film" },
    { label: "Runtime", value: project.duration },
    { label: "Subject / Product", value: project.subjectOrProduct },
    { label: "Language", value: project.language || "" },
    { label: "Learner level", value: project.learnerLevel || "" },
    { label: "Year", value: project.year },
    { label: "Organisation", value: project.organisation },
  ];

  return (
    <div
      className="modal-overlay fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-[#111111]/70 px-0 sm:px-6 py-0 sm:py-8"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel relative w-full max-w-6xl max-h-[100dvh] overflow-y-auto bg-[#F6F4EF] text-[#111111]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-[#111111]/10 bg-[#F6F4EF]/95 px-5 sm:px-8 py-4 backdrop-blur">
          <div className="min-w-0">
            <p className="label text-[#888884] mb-2">{project.id.replace("-", " ")}</p>
            <h3 className="font-display text-2xl sm:text-4xl tracking-[-0.03em] leading-[0.95] truncate pr-4">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            className="icon-btn mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-[#111111]/20 hover:border-[#111111] transition-colors"
            aria-label="Close project details"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-8 bg-[#111111]">
            <div className="relative aspect-video w-full">
              {project.embedUrl ? (
                project.videoProvider === "direct" ? (
                  <video
                    src={project.embedUrl}
                    poster={project.thumbnailUrl || undefined}
                    className="absolute inset-0 h-full w-full bg-black"
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <iframe
                    src={project.embedUrl}
                    title={project.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                )
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center text-[#F6F4EF]">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F6F4EF]/25">
                    <svg width="18" height="20" viewBox="0 0 16 18" fill="currentColor" className="ml-1 text-[#F6F4EF]/70">
                      <path d="M1 1.5L15 9L1 16.5V1.5Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl tracking-[-0.03em] mb-2">Video link pending</p>
                    <p className="text-sm text-[#F6F4EF]/60 max-w-md mx-auto leading-relaxed">
                      This project slot is ready. The final video will be embedded here once its link is provided and verified.
                    </p>
                  </div>
                  {project.sourceVideoUrl && (
                    <a
                      href={project.sourceVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#FF5630] hover:text-[#ff7a5f] transition-colors"
                    >
                      Open original video
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 p-5 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#111111]/10">
            <p className="label text-[#888884] mb-4">Project details</p>
            <div className="mb-6">
              {meta.map((m) => (
                <MetaRow key={m.label} label={m.label} value={m.value} />
              ))}
            </div>
            {project.sourceVideoUrl && (
              <a
                href={project.sourceVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#111111] hover:text-[#FF5630] transition-colors"
              >
                Open original source
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[#111111]/10">
          <div className="p-5 sm:p-8 md:border-r border-[#111111]/10">
            <p className="label text-[#888884] mb-4">Overview</p>
            <p className="text-[15px] leading-7 text-[#333330] mb-6">{project.description}</p>

            <p className="label text-[#888884] mb-3">My contribution</p>
            <p className="text-[15px] leading-7 text-[#333330] mb-6">{project.myContribution}</p>

            {project.creativeObjective && (
              <>
                <p className="label text-[#888884] mb-3">Creative objective</p>
                <p className="text-[15px] leading-7 text-[#333330] mb-6">{project.creativeObjective}</p>
              </>
            )}
            {project.editingApproach && (
              <>
                <p className="label text-[#888884] mb-3">Editing approach</p>
                <p className="text-[15px] leading-7 text-[#333330]">{project.editingApproach}</p>
              </>
            )}
            {project.storyboardApproach && (
              <>
                <p className="label text-[#888884] mb-3">Storyboard / structure</p>
                <p className="text-[15px] leading-7 text-[#333330] mb-6">{project.storyboardApproach}</p>
              </>
            )}
            {project.visualStyle && (
              <>
                <p className="label text-[#888884] mb-3">Visual style</p>
                <p className="text-[15px] leading-7 text-[#333330]">{project.visualStyle}</p>
              </>
            )}
          </div>
          <div className="p-5 sm:p-8 border-t md:border-t-0 border-[#111111]/10">
            <p className="label text-[#888884] mb-4">Tools & production</p>
            <div className="space-y-5">
              <div>
                <p className="text-sm text-[#888884] mb-1">AI video models</p>
                <p className="text-[15px] leading-7 text-[#333330]">
                  {project.aiVideoModelsUsed.length ? project.aiVideoModelsUsed.join(", ") : "To be confirmed."}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#888884] mb-1">AI voice tools</p>
                <p className="text-[15px] leading-7 text-[#333330]">
                  {project.aiVoiceModelsUsed.length ? project.aiVoiceModelsUsed.join(", ") : "To be confirmed."}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#888884] mb-1">Editing & post-production</p>
                <p className="text-[15px] leading-7 text-[#333330]">
                  {project.editingSoftwareUsed.length ? project.editingSoftwareUsed.join(", ") : "To be confirmed."}
                </p>
              </div>
              {project.workflowNotes && (
                <div>
                  <p className="text-sm text-[#888884] mb-1">Workflow notes</p>
                  <p className="text-[15px] leading-7 text-[#333330]">{project.workflowNotes}</p>
                </div>
              )}
            </div>
            <div className="mt-8 pt-6 border-t border-[#111111]/10">
              <p className="label text-[#888884] mb-3">Attribution</p>
              <p className="text-sm leading-6 text-[#555552]">
                <span className="text-[#111111]">Organisation:</span> {project.organisation}
              </p>
              <p className="text-sm leading-6 text-[#555552] mt-2">
                <span className="text-[#111111]">Context:</span> Produced as part of professional work with PW (Physics Wallah). Public display subject to applicable permissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
