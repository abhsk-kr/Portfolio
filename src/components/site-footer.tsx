import Link from "next/link";
import { NAV } from "@/data/nav";

export default function SiteFooter() {
  return (
    <footer className="bg-[#111111] text-[#F6F4EF] border-t border-[#F6F4EF]/10">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-end justify-between">
          <div>
            <Link href="/" className="font-display text-2xl sm:text-3xl tracking-[-0.02em]">
              ABHISHEK KUMAR
            </Link>
            <p className="mt-3 label text-[#F6F4EF]/45 tracking-[0.2em]">
              Video Editing <span className="text-[#FF5630] mx-2">•</span> Motion Design <span className="text-[#FF5630] mx-2">•</span> Visual Storytelling
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F6F4EF]/55 hover:text-[#F6F4EF] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F6F4EF]/10 flex flex-col lg:flex-row gap-6 lg:items-start justify-between">
          <p className="text-xs leading-6 text-[#F6F4EF]/40 max-w-3xl">
            Selected works featured in this portfolio were created during my professional work with PW (Physics Wallah) and are showcased to demonstrate my contributions to video editing, motion design, and AI-assisted content production. All applicable trademarks, brand assets, and content rights remain with PW and/or their respective rights holders. This is an independent personal portfolio and is not an official PW website or endorsement. Public display of the work is subject to applicable permissions.
          </p>
          <div className="shrink-0 text-xs text-[#F6F4EF]/40 lg:text-right">
            <p>© 2026 Abhishek Kumar</p>
            <p className="mt-1">Built with care.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
