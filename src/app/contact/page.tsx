import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Abhishek Kumar for AI-assisted video editing, motion design, and visual storytelling projects.",
};

const LINKS: { label: string; value: string; href: string; arrow: string; download?: boolean }[] = [
  { label: "Email", value: "meabhsk@gmail.com", href: "mailto:meabhsk@gmail.com", arrow: "↗" },
  { label: "Resume", value: "Download PDF", href: "/Abhishek_Kumar_Resume.pdf", arrow: "↓", download: true },
  { label: "Phone", value: "+91-9773582546", href: "tel:+919773582546", arrow: "↗" },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="HAVE A STORY"
        accent="TO TELL?"
        description="Let's bring the next idea into motion. Available for educational films, promotional content, motion design, and AI-assisted production."
        dark
        meta="Greater Noida, UP · IN"
      />
      <section className="relative bg-[#111111] text-[#F6F4EF] grain grain-dark overflow-hidden">
        <div className="aurora aurora-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
            <Reveal variant="up" className="lg:col-span-7">
              <p className="font-display text-2xl sm:text-3xl tracking-[-0.02em] text-[#F6F4EF]/75">
                Let&apos;s bring the next idea into <span className="serif italic text-[#F6F4EF]">motion.</span>
              </p>
              <p className="mt-6 text-[15px] leading-8 text-[#F6F4EF]/60 max-w-xl">
                Tell me about the story, the audience, and the deadline. I&apos;ll help shape it into something clear, visual, and memorable.
              </p>
              <a href="mailto:meabhsk@gmail.com" className="btn-primary mt-8">
                Send an email
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" />
                </svg>
              </a>
            </Reveal>
            <Reveal variant="up" delay={120} className="lg:col-span-5">
              <div className="space-y-5">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    download={link.download || undefined}
                    className="group flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4 hover:border-[#FF5630] transition-colors"
                  >
                    <div>
                      <p className="label text-[#F6F4EF]/45 mb-1">{link.label}</p>
                      <p className="text-lg sm:text-xl text-[#F6F4EF] group-hover:text-[#FF5630] transition-colors">{link.value}</p>
                    </div>
                    <span className="text-[#F6F4EF]/40 group-hover:text-[#FF5630] transition-colors" aria-hidden="true">{link.arrow}</span>
                  </a>
                ))}
                <div className="flex items-center justify-between gap-4 border-b border-[#F6F4EF]/15 py-4">
                  <div>
                    <p className="label text-[#F6F4EF]/45 mb-1">Location</p>
                    <p className="text-lg text-[#F6F4EF]">Greater Noida, Uttar Pradesh, India</p>
                  </div>
                  <span className="text-[#F6F4EF]/25 text-sm">IN</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
