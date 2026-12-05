import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/page-intro";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Abhishek Kumar — AI Video Editor and Motion Designer working at the intersection of AI-assisted video production, motion design, and visual storytelling.",
};

const STRENGTHS = [
  "AI video generation & animation",
  "AI voice generation & narration",
  "Video editing & post-production",
  "Motion graphics & visual rhythm",
  "Educational & promotional storytelling",
];

const CERTS = [
  "Oracle SQL Certified Professional",
  "NPTEL: Software Engineering",
  "NPTEL: Compiler Design",
  "Co-authored paper published at ICRACS 2026",
  "3 live deployed projects (Render/Vercel)",
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="THE PERSON"
        accent="BEHIND THE FRAMES."
        description="I'm Abhishek Kumar, a creative professional working at the intersection of AI-assisted video production, motion design, and visual storytelling."
        meta="Greater Noida, India"
      />
      <section className="bg-[#F6F4EF] text-[#111111]">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
            <Reveal variant="left" className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="aspect-[4/5] bg-[#EAE7E0] relative overflow-hidden border border-[#111111]/10 group">
                  <Image
                    src="/portrait.PNG"
                    alt="Portrait of Abhishek Kumar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 bg-gradient-to-t from-[#111111]/70 to-transparent">
                    <p className="font-display text-xl tracking-[-0.02em] text-white">Abhishek Kumar</p>
                    <p className="text-sm text-white/80 mt-1">Greater Noida, India</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-4">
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
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal variant="up">
                <p className="text-xl sm:text-2xl leading-9 sm:leading-10 text-[#1a1a1a] max-w-3xl font-display tracking-[-0.01em]">
                  I&apos;m Abhishek Kumar, a creative professional working at the intersection of{" "}
                  <span className="serif italic text-[#FF5630]">AI-assisted video production</span>, motion design, and visual storytelling.
                </p>
              </Reveal>
              <Reveal variant="up" delay={90}>
                <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-8 text-[#444441] max-w-2xl">
                  <p>
                    My work spans educational explainers and promotional films, combining new-generation creative tools with careful editing, consistent visual direction, and engaging storytelling. I handle the full pipeline — from concept and AI-generated visuals to voice, animation, and final post-production.
                  </p>
                  <p>
                    With a B.Tech in Computer Science and a strong foundation in Science (Class XII PCM, 83.33%), I bring technical understanding and design sensibility together to make complex ideas clear, visual, and memorable for learners and brands.
                  </p>
                </div>
              </Reveal>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 border-t border-[#111111]/10 pt-8">
                <Reveal variant="up">
                  <div>
                    <p className="label text-[#888884] mb-3">Core strengths</p>
                    <ul className="space-y-2 text-[15px] text-[#333330]">
                      {STRENGTHS.map((s) => (
                        <li key={s} className="flex gap-3"><span className="text-[#FF5630]">—</span>{s}</li>
                      ))}
                    </ul>

                    <p className="label text-[#888884] mb-3 mt-8">Experience</p>
                    <div className="text-[15px] text-[#333330] leading-7">
                      <p className="font-medium text-[#111111]">AI Content R&amp;D (Trainee)</p>
                      <p className="text-[#666663]">Physics Wallah · Aug 2026 – Present</p>
                      <p className="mt-2 text-[#555552]">Researching and building AI-assisted content pipelines — exploring generative tools for video, voice, and visuals, and turning findings into clear, production-ready educational material.</p>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="up" delay={100}>
                  <div>
                    <p className="label text-[#888884] mb-3">Education</p>
                    <div className="space-y-4 text-[15px] text-[#333330] leading-7">
                      <p>
                        <span className="text-[#111111]">B.Tech, Computer Science &amp; Engineering</span>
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
                </Reveal>
              </div>

              <Reveal variant="up" className="mt-10 border-t border-[#111111]/10 pt-8">
                <p className="label text-[#888884] mb-4">Certifications &amp; highlights</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#555552]">
                  {CERTS.map((item) => (
                    <span key={item} className="flex items-center gap-3">
                      <span className="h-1 w-1 rounded-full bg-[#FF5630]" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="up" className="mt-12 p-6 sm:p-7 border border-[#111111]/10 bg-[#F0EEEA]">
                <p className="label text-[#888884] mb-3">Professional attribution note</p>
                <p className="text-sm leading-7 text-[#555552]">
                  Selected works featured in this portfolio were created during my professional work with PW (Physics Wallah) and are showcased to demonstrate my contributions to video editing, motion design, and AI-assisted content production. All applicable trademarks, brand assets, and content rights remain with PW and/or their respective rights holders. This is an independent personal portfolio and is not an official PW website or endorsement. Public display of the work is subject to applicable permissions.
                </p>
              </Reveal>

              <Reveal variant="fade" className="mt-10">
                <Link href="/contact" className="btn-ghost">
                  Get in touch
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
