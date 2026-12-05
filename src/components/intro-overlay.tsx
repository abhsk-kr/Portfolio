"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export default function IntroOverlay() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"visible" | "leaving" | "gone">("visible");

  useEffect(() => {
    if (reduced) return;
    const t1 = window.setTimeout(() => setPhase("leaving"), 1700);
    const t2 = window.setTimeout(() => setPhase("gone"), 2400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduced]);

  if (reduced || phase === "gone") return null;

  const visible = phase === "visible";

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#111111] text-[#F6F4EF]"
      style={{
        animation: visible ? "none" : "introOut 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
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
        onClick={() => setPhase("gone")}
        className="absolute bottom-8 right-6 sm:right-10 label text-[#F6F4EF]/50 hover:text-[#F6F4EF] transition-colors"
      >
        Skip
      </button>
    </div>
  );
}
