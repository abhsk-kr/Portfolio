"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { projects, promoProjects, eduProjects, type Project, type ProjectCategory } from "@/data/projects";

type Filter = "all" | ProjectCategory;

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Promo Films", href: "#promo" },
  { label: "Educational", href: "#educational" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const STATS = [
  { value: "19", label: "Video Projects" },
  { value: "04", label: "Promotional Films" },
  { value: "15", label: "Educational Films" },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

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
          <p className="font-display text-xl sm:text-2xl tracking-[-0.03em]">
            {project.title}
          </p>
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

function MetaRow({ label, value }: { label: string; value: string }) {
  if (!value || value === "—") return null;
  return (
    <div className="flex gap-4 py-3 border-b border-[#111111]/10 text-sm">
      <span className="w-32 shrink-0 text-[#888884]">{label}</span>
      <span className="text-[#111111]">{value}</span>
    </div>
  );
}

function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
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

function ProjectCard({
  project,
  onOpen,
  dark = false,
  size = "default",
}: {
  project: Project;
  onOpen: (p: Project) => void;
  dark?: boolean;
  size?: "default" | "featured";
}) {
  return (
    <article className={`project-card group ${size === "featured" ? "md:col-span-2" : ""}`}>
      <button
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`Open project ${project.id}: ${project.title}`}
      >
        <div className={`relative overflow-hidden ${size === "featured" ? "aspect-[16/8.5]" : "aspect-[16/10]"} ${dark ? "bg-[#1a1a1a]" : "bg-[#EAE7E0]"}`}>
          <ProjectThumb project={project} dark={dark} />
          <div className="absolute inset-0 bg-[#111111]/0 transition-colors duration-500 group-hover:bg-[#111111]/10" />
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <span className={`label ${dark ? "text-[#F6F4EF]/70" : "text-[#111111]/60"} bg-transparent`}>
              {project.sourceVideoUrl ? "Ready to watch" : "Link pending"}
            </span>
          </div>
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
            <h3 className={`font-display text-[1.6rem] sm:text-[2rem] leading-[0.95] tracking-[-0.03em] ${dark ? "text-[#F6F4EF]" : "text-[#111111]"}`}>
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
        <div className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-[0.08em] uppercase ${dark ? "text-[#F6F4EF]/45" : "text-[#888884]"}`}>
          <span>{project.duration}</span>
          <span>{project.subjectOrProduct}</span>
          <span>{project.year || "Year TBD"}</span>
        </div>
      </button>
    </article>
  );
}

function SectionHeading({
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
        <p className={`label mb-5 flex items-center gap-4 ${dark ? "text-[#F6F4EF]/55" : "text-[#888884]"}`}>
          <span className={`inline-block h-px w-8 ${dark ? "bg-[#F6F4EF]/30" : "bg-[#111111]/25"}`} />
          {eyebrow}
        </p>
        <h2 className={`display text-[clamp(2.6rem,8vw,6.6rem)] ${dark ? "text-[#F6F4EF]" : "text-[#111111]"}`}>
          {title}
          {titleAccent ? <span className="text-[#FF5630]"> {titleAccent}</span> : null}
        </h2>
      </div>
      <div className="lg:col-span-5 lg:pb-3">
        <p className={`text-base sm:text-lg leading-8 max-w-xl ${dark ? "text-[#F6F4EF]/68" : "text-[#555552]"}`}>
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [introPhase, setIntroPhase] = useState<"visible" | "leaving" | "gone">("visible");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const t1 = window.setTimeout(() => setIntroPhase("leaving"), 1700);
    const t2 = window.setTimeout(() => setIntroPhase("gone"), 2400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion]);

  const introGone = reducedMotion || introPhase === "gone";
  const introVisible = !reducedMotion && introPhase === "visible";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const openProject = useCallback((p: Project) => setSelected(p), []);
  const closeProject = useCallback(() => setSelected(null), []);

  const onNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen bg-[#F6F4EF] text-[#111111]">
      {/* Intro overlay */}
      {!introGone && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#111111] text-[#F6F4EF]"
          style={{
            animation: introVisible ? "none" : "introOut 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
          }}
          aria-hidden="true"
        >
          <div className="px-6 text-center">
            <p className="label text-[#F6F4EF]/55 mb-5 tracking-[0.32em]">The Edit</p>
            <div className="overflow-hidden">
              <h1
                className="display text-[clamp(2.2rem,10vw,8rem)] text-[#F6F4EF]"
                style={{ animation: "revealLine 1s cubic-bezier(0.16,1,0.3,1) both" }}
              >
                ABHISHEK KUMAR
              </h1>
            </div>
            <div className="mt-5 overflow-hidden">
              <p
                className="font-display text-[clamp(0.75rem,2.2vw,1.25rem)] tracking-[0.28em] text-[#F6F4EF]/70 uppercase"
                style={{ animation: "revealLine 1s cubic-bezier(0.16,1,0.3,1) 0.2s both" }}
              >
                AI Video Editor <span className="text-[#FF5630]">/</span> Motion Designer
              </p>
            </div>
          </div>
          <button
            onClick={() => { setIntroPhase("gone"); }}
            className="absolute bottom-8 right-6 sm:right-10 label text-[#F6F4EF]/50 hover:text-[#F6F4EF] transition-colors"
          >
            Skip
          </button>
        </div>
      )}

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen ? "bg-[#F6F4EF]/92 backdrop-blur-md border-b border-[#111111]/10" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex h-[72px] sm:h-20 items-center justify-between gap-6">
            <a
              href="#top"
              className="font-display text-[15px] sm:text-base tracking-[0.08em] font-semibold uppercase"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }); }}
            >
              Abhishek Kumar
            </a>
            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); onNavClick(item.href); }}
                  className="nav-link text-[11px] font-semibold tracking-[0.16em] uppercase text-[#333330] hover:text-[#111111] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); onNavClick("#contact"); }}
                className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#111111] hover:text-[#FF5630] transition-colors"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-[#FF5630]" />
                Let&apos;s talk
              </a>
              <button
                className="lg:hidden flex h-10 w-10 items-center justify-center -mr-2"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span className="relative block h-4 w-6">
                  <span className={`absolute left-0 top-0 h-px w-6 bg-[#111111] transition-transform duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-[7px] h-px w-6 bg-[#111111] transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                  <span className={`absolute left-0 top-[14px] h-px w-6 bg-[#111111] transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" className="lg:hidden border-t border-[#111111]/10 bg-[#F6F4EF]" aria-label="Mobile">
            <div className="mx-auto max-w-[1800px] px-5 sm:px-8 py-6 flex flex-col">
              {NAV.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); onNavClick(item.href); }}
                  className="flex items-baseline gap-4 py-3 border-b border-[#111111]/8 last:border-b-0"
                >
                  <span className="font-display text-xs text-[#FF5630]">0{i + 1}</span>
                  <span className="font-display text-2xl tracking-[-0.02em]">{item.label}</span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative grain overflow-hidden border-b border-[#111111]/10 pt-[72px] sm:pt-20">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
            <div className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] flex flex-col justify-end py-10 sm:py-14 lg:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
                <div className="lg:col-span-9">
                  <p className="label text-[#888884] mb-6 sm:mb-8 flex items-center gap-4 fade-up stagger-1">
                    <span className="inline-block h-px w-8 bg-[#111111]/25" />
                    AI Video Editor &bull; Motion Designer &bull; Greater Noida, UP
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
                  <a
                    href="#work"
                    onClick={(e) => { e.preventDefault(); onNavClick("#work"); }}
                    className="btn-primary"
                  >
                    Explore my work
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M5 12h14m-6-5 5 5-5 5" />
                    </svg>
                  </a>
                  <a
                    href="#process"
                    onClick={(e) => { e.preventDefault(); onNavClick("#process"); }}
                    className="btn-ghost"
                  >
                    About my process
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
                <p className="font-display text-lg sm:text-xl tracking-[-0.02em] text-[#333330]">
                  <span className="text-[#FF5630]">19</span> projects. Two creative worlds.{" "}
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
                      {stat.value}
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
            <span className="h-px w-10 bg-[#888884]/50" />
          </div>
        </section>

        {/* Marquee */}
        <div className="border-b border-[#111111]/10 bg-[#F6F4EF] py-4 overflow-hidden" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8 px-4">
                {[
                  "AI Video Editing",
                  "Motion Design",
                  "Educational Storytelling",
                  "Promotional Films",
                  "Visual Direction",
                  "Post-Production",
                ].map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8">
                    <span className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111]/70 whitespace-nowrap">
                      {item}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5630] shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Work */}
        <section id="work" className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <SectionHeading
              eyebrow="Selected Work"
              title="SELECTED WORK."
              description="A collection of stories designed, generated, animated, and brought together through creative editing."
              dark
            />

            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 sm:mb-14 border-b border-[#F6F4EF]/10 pb-5">
              {([
                { key: "all", label: "All Projects" },
                { key: "promotional", label: "Promotional Films" },
                { key: "educational", label: "Educational Films" },
              ] as { key: Filter; label: string }[]).map((f) => (
                <button
                  key={f.key}
                  className="filter-btn filter-btn-light"
                  data-active={activeFilter === f.key}
                  onClick={() => setActiveFilter(f.key)}
                  aria-pressed={activeFilter === f.key}
                >
                  {f.label}
                  <span className="ml-2 text-[10px] text-[#F6F4EF]/35">
                    {f.key === "all" ? projects.length : f.key === "promotional" ? promoProjects.length : eduProjects.length}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                  dark
                  size={activeFilter === "all" && index === 0 ? "featured" : "default"}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Promotional Films */}
        <section id="promo" className="bg-[#F6F4EF] text-[#111111] border-b border-[#111111]/10">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <SectionHeading
              eyebrow="01 / Promotional Films"
              title="MADE TO CAPTURE"
              titleAccent="ATTENTION."
              description="Promotional films combining strong visual storytelling, motion graphics, sound, and modern AI-assisted production workflows."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
              {promoProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                  size={index === 0 ? "featured" : "default"}
                />
              ))}
            </div>
            <div className="mt-14 sm:mt-18 pt-8 border-t border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#666663] max-w-2xl leading-7">
                Each promotional film includes a dedicated detail view for creative objective, editing approach, tools used, contribution, and organisation attribution.
              </p>
              <p className="label text-[#888884]">2–3 min each (approx.)</p>
            </div>
          </div>
        </section>

        {/* Educational Films */}
        <section id="educational" className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative border-b border-[#F6F4EF]/10">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <SectionHeading
              eyebrow="02 / Educational Films"
              title="MAKING KNOWLEDGE"
              titleAccent="MOVE."
              description="Complex concepts transformed into engaging, understandable, visually compelling learning experiences."
              dark
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
              {eduProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                  dark
                  size={index === 0 ? "featured" : "default"}
                />
              ))}
            </div>
            <div className="mt-14 sm:mt-18 pt-8 border-t border-[#F6F4EF]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#F6F4EF]/62 max-w-2xl leading-7">
                Educational films are presented with the same cinematic care as promotional work — with space for subject, learner level, workflow, contribution, and verified tool credits.
              </p>
              <p className="label text-[#F6F4EF]/45">5–6 min each (approx.)</p>
            </div>
          </div>
        </section>

        {/* Toolkit */}
        <section id="toolkit" className="bg-[#F6F4EF] text-[#111111] border-b border-[#111111]/10">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <SectionHeading
              eyebrow="The Creative Toolkit"
              title="THE CREATIVE"
              titleAccent="TOOLKIT."
              description="Combining AI-assisted production with storytelling, design judgement, motion graphics, and meticulous post-production."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[#111111]/10">
              {[
                {
                  num: "01",
                  title: "AI Video Generation & Animation",
                  note: "Confirmed tools used across showcased projects.",
                  items: [
                    "MiniMax",
                    "Google AI Studio",
                    "AI-assisted animation workflows",
                  ],
                },
                {
                  num: "02",
                  title: "AI Voice Generation",
                  note: "Confirmed narration / voice workflow.",
                  items: [
                    "ElevenLabs",
                    "AI voice generation & timing",
                  ],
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
              ].map((group, i) => (
                <div
                  key={group.num}
                  className={`py-8 sm:py-10 ${i % 2 === 0 ? "md:pr-10 md:border-r border-[#111111]/10" : "md:pl-10"} ${i < 2 ? "border-b border-[#111111]/10" : ""} ${i === 2 ? "border-b md:border-b-0 border-[#111111]/10" : ""}`}
                >
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className="font-display text-sm text-[#FF5630]">{group.num}</span>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-[-0.02em] leading-none">{group.title}</h3>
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
              ))}
            </div>
            <p className="mt-8 text-xs leading-6 text-[#888884] max-w-3xl">
              Confirmed tools shown: MiniMax, Google AI Studio, and ElevenLabs. Editing software/model versions can be added when confirmed.
            </p>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative border-b border-[#F6F4EF]/10">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <SectionHeading
              eyebrow="Behind the Frames"
              title="BEHIND THE"
              titleAccent="FRAMES."
              description="Technology accelerates the process. Creative decisions shape the result."
              dark
            />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-0 border-t border-[#F6F4EF]/10">
              {[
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
              ].map((step, i) => (
                <div
                  key={step.num}
                  className={`py-8 sm:py-10 ${i < 3 ? "xl:border-r xl:border-[#F6F4EF]/10" : ""} ${i < 2 ? "md:border-b xl:border-b-0 border-[#F6F4EF]/10" : ""} ${i === 2 ? "md:border-b-0 border-b xl:border-b-0 border-[#F6F4EF]/10" : ""} ${i % 2 === 0 ? "md:pr-8 md:border-r xl:border-r-[#F6F4EF]/10 md:border-[#F6F4EF]/10" : "md:pl-8 xl:pl-8"} xl:px-8 xl:first:pl-0 xl:last:pr-0`}
                >
                  <p className="font-display text-[3.5rem] sm:text-[4.5rem] leading-none tracking-[-0.04em] text-[#F6F4EF]/10 mb-6">
                    {step.num}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] leading-[1.05] tracking-[-0.02em] mb-4 max-w-[14ch]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-[#F6F4EF]/62 max-w-sm">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-[#F6F4EF] text-[#111111] border-b border-[#111111]/10">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="label text-[#888884] mb-5 flex items-center gap-4">
                  <span className="inline-block h-px w-8 bg-[#111111]/25" />
                  About
                </p>
                <h2 className="display text-[clamp(2.6rem,7vw,5.8rem)] mb-8">
                  THE PERSON
                  <br />
                  BEHIND THE <span className="text-[#FF5630]">FRAMES.</span>
                </h2>
                <div className="aspect-[4/5] bg-[#EAE7E0] relative overflow-hidden border border-[#111111]/10">
                  <Image
                    src="/portrait.PNG"
                    alt="Portrait of Abhishek Kumar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 bg-gradient-to-t from-[#111111]/70 to-transparent">
                    <p className="font-display text-xl tracking-[-0.02em] text-white">Abhishek Kumar</p>
                    <p className="text-sm text-white/80 mt-1">Greater Noida, India</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pt-16">
                <p className="text-xl sm:text-2xl leading-9 sm:leading-10 text-[#1a1a1a] max-w-3xl font-display tracking-[-0.01em]">
                  I&apos;m Abhishek Kumar, a creative professional working at the intersection of{" "}
                  <span className="serif italic text-[#FF5630]">AI-assisted video production</span>, motion design, and visual storytelling.
                </p>
                <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-8 text-[#444441] max-w-2xl">
                  <p>
                    My work spans educational explainers and promotional films, combining new-generation creative tools with careful editing, consistent visual direction, and engaging storytelling. I handle the full pipeline — from concept and AI-generated visuals to voice, animation, and final post-production.
                  </p>
                  <p>
                    With a B.Tech in Computer Science and a strong foundation in Science (Class XII PCM, 83.33%), I bring technical understanding and design sensibility together to make complex ideas clear, visual, and memorable for learners and brands.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 border-t border-[#111111]/10 pt-8">
                  <div>
                    <p className="label text-[#888884] mb-3">Core strengths</p>
                    <ul className="space-y-2 text-[15px] text-[#333330]">
                      {["AI video generation & animation", "AI voice generation & narration", "Video editing & post-production", "Motion graphics & visual rhythm", "Educational & promotional storytelling"].map((s) => (
                        <li key={s} className="flex gap-3"><span className="text-[#FF5630]">—</span>{s}</li>
                      ))}
                    </ul>

                    <p className="label text-[#888884] mb-3 mt-8">Experience</p>
                    <div className="text-[15px] text-[#333330] leading-7">
                      <p className="font-medium text-[#111111]">AI Content R&D (Trainee)</p>
                      <p className="text-[#666663]">Physics Wallah · Aug 2026 – Present</p>
                      <p className="mt-2 text-[#555552]">Researching and building AI-assisted content pipelines — exploring generative tools for video, voice, and visuals, and turning findings into clear, production-ready educational material.</p>
                    </div>
                  </div>

                  <div>
                    <p className="label text-[#888884] mb-3">Education</p>
                    <div className="space-y-4 text-[15px] text-[#333330] leading-7">
                      <p>
                        <span className="text-[#111111]">B.Tech, Computer Science & Engineering</span>
                        <br /><span className="text-[#666663]">Galgotias University, Greater Noida · 2022–2026 · CGPA 7.47/10</span>
                      </p>
                      <p>
                        <span className="text-[#111111]">Class XII (PCM)</span>
                        <br /><span className="text-[#666663]">Kiddy Convent High School, Patna · 2021 · 83.33%</span>
                      </p>
                      <p>
                        <span className="text-[#111111]">Class X</span>
                        <br /><span className="text-[#666663]">Patna Central School, Patna · 2019 · 74%</span>
                      </p>
                    </div>

                    <p className="label text-[#888884] mb-3 mt-8">Contact</p>
                    <p className="text-[15px] text-[#333330] leading-7">
                      <a href="mailto:meabhsk@gmail.com" className="hover:text-[#FF5630] transition-colors underline decoration-[#111111]/20 underline-offset-4">meabhsk@gmail.com</a>
                      <br />
                      <a href="tel:+919773582546" className="hover:text-[#FF5630] transition-colors underline decoration-[#111111]/20 underline-offset-4">+91-9773582546</a>
                      <br />
                      <span className="text-[#666663]">Greater Noida, Uttar Pradesh, India</span>
                    </p>
                  </div>
                </div>

                <div className="mt-10 border-t border-[#111111]/10 pt-8">
                  <p className="label text-[#888884] mb-4">Certifications & highlights</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#555552]">
                    {[
                      "Oracle SQL Certified Professional",
                      "NPTEL: Software Engineering",
                      "NPTEL: Compiler Design",
                      "Co-authored paper published at ICRACS 2026",
                      "3 live deployed projects (Render/Vercel)",
                    ].map((item) => (
                      <span key={item} className="flex items-center gap-3">
                        <span className="h-1 w-1 rounded-full bg-[#FF5630]" aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <a href="mailto:meabhsk@gmail.com" className="btn-primary">
                    Email me
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                  <a href="/Abhishek_Kumar_Resume.pdf" download className="inline-flex items-center gap-3 px-5 py-4 border border-[#111111]/20 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#111111] hover:border-[#FF5630] hover:text-[#FF5630] transition-colors">
                    Download resume
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" />
                    </svg>
                  </a>
                </div>

                <div className="mt-12 p-6 sm:p-7 border border-[#111111]/10 bg-[#F0EEEA]">
                  <p className="label text-[#888884] mb-3">Professional attribution note</p>
                  <p className="text-sm leading-7 text-[#555552]">
                    Selected works featured in this portfolio were created during my professional work with PW (Physics Wallah) and are showcased to demonstrate my contributions to video editing, motion design, and AI-assisted content production. All applicable trademarks, brand assets, and content rights remain with PW and/or their respective rights holders. This is an independent personal portfolio and is not an official PW website or endorsement. Public display of the work is subject to applicable permissions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Closing */}
        <section id="contact" className="bg-[#111111] text-[#F6F4EF] grain grain-dark relative">
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <p className="label text-[#F6F4EF]/55 mb-5 flex items-center gap-4">
                  <span className="inline-block h-px w-8 bg-[#F6F4EF]/25" />
                  Contact
                </p>
                <h2 className="display text-[clamp(2.8rem,9vw,7.8rem)]">
                  HAVE A STORY
                  <br />
                  TO <span className="text-[#FF5630]">TELL?</span>
                </h2>
                <p className="mt-8 font-display text-2xl sm:text-3xl tracking-[-0.02em] text-[#F6F4EF]/75">
                  Let&apos;s bring the next idea into <span className="serif italic text-[#F6F4EF]">motion.</span>
                </p>
              </div>
              <div className="lg:col-span-4 lg:pb-2">
                <div className="space-y-5">
                  <a
                    href="mailto:meabhsk@gmail.com"
                    className="group flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4 hover:border-[#FF5630] transition-colors"
                  >
                    <div>
                      <p className="label text-[#F6F4EF]/45 mb-1">Email</p>
                      <p className="text-lg sm:text-xl text-[#F6F4EF] group-hover:text-[#FF5630] transition-colors">meabhsk@gmail.com</p>
                    </div>
                    <span className="text-[#F6F4EF]/40 group-hover:text-[#FF5630] transition-colors" aria-hidden="true">↗</span>
                  </a>
                  <a
                    href="/Abhishek_Kumar_Resume.pdf"
                    download
                    className="group flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4 hover:border-[#FF5630] transition-colors"
                  >
                    <div>
                      <p className="label text-[#F6F4EF]/45 mb-1">Resume</p>
                      <p className="text-lg text-[#F6F4EF] group-hover:text-[#FF5630] transition-colors">Download PDF</p>
                    </div>
                    <span className="text-[#F6F4EF]/40 group-hover:text-[#FF5630] transition-colors" aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="tel:+919773582546"
                    className="group flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4 hover:border-[#FF5630] transition-colors"
                  >
                    <div>
                      <p className="label text-[#F6F4EF]/45 mb-1">Phone</p>
                      <p className="text-lg sm:text-xl text-[#F6F4EF] group-hover:text-[#FF5630] transition-colors">+91-9773582546</p>
                    </div>
                    <span className="text-[#F6F4EF]/40 group-hover:text-[#FF5630] transition-colors" aria-hidden="true">↗</span>
                  </a>
                  <div className="flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4">
                    <div>
                      <p className="label text-[#F6F4EF]/45 mb-1">Location</p>
                      <p className="text-lg text-[#F6F4EF]">Greater Noida, Uttar Pradesh, India</p>
                    </div>
                    <span className="text-[#F6F4EF]/25 text-sm">IN</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 sm:mt-20 pt-8 border-t border-[#F6F4EF]/10 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <p className="font-display text-2xl sm:text-3xl tracking-[-0.02em]">ABHISHEK KUMAR</p>
                <p className="mt-3 label text-[#F6F4EF]/45 tracking-[0.2em]">
                  Video Editing <span className="text-[#FF5630] mx-2">•</span> Motion Design <span className="text-[#FF5630] mx-2">•</span> Visual Storytelling
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {NAV.slice(0, 5).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); onNavClick(item.href); }}
                    className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F6F4EF]/55 hover:text-[#F6F4EF] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <footer className="border-t border-[#F6F4EF]/10">
            <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-8 flex flex-col lg:flex-row gap-6 lg:items-start justify-between">
              <p className="text-xs leading-6 text-[#F6F4EF]/40 max-w-3xl">
                Selected works featured in this portfolio were created during my professional work with PW (Physics Wallah) and are showcased to demonstrate my contributions to video editing, motion design, and AI-assisted content production. All applicable trademarks, brand assets, and content rights remain with PW and/or their respective rights holders. This is an independent personal portfolio and is not an official PW website or endorsement. Public display of the work is subject to applicable permissions.
              </p>
              <div className="shrink-0 text-xs text-[#F6F4EF]/40 lg:text-right">
                <p>© 2026 Abhishek Kumar</p>
                <p className="mt-1">Built with care.</p>
              </div>
            </div>
          </footer>
        </section>
      </main>

      {selected && <VideoModal project={selected} onClose={closeProject} />}
    </div>
  );
}
