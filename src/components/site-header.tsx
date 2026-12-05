"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/data/nav";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = scrolled || menuOpen || !isHome;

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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "bg-[#F6F4EF]/92 backdrop-blur-md border-b border-[#111111]/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <span key={pathname} className="route-progress" aria-hidden="true" />
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-[72px] sm:h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-[15px] sm:text-base tracking-[0.08em] font-semibold uppercase"
          >
            Abhishek Kumar
          </Link>
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary">
            {NAV.filter((item) => item.href !== "/").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(item.href)}
                className="nav-link text-[11px] font-semibold tracking-[0.16em] uppercase text-[#333330] hover:text-[#111111] transition-colors"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#111111] hover:text-[#FF5630] transition-colors"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#FF5630] pulse-dot" />
              Let&apos;s talk
            </Link>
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
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-[#111111]/10 bg-[#F6F4EF] max-h-[calc(100svh-72px)] overflow-y-auto"
          aria-label="Mobile"
        >
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 py-6 flex flex-col">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-baseline gap-4 py-3 border-b border-[#111111]/8 last:border-b-0 ${
                  isActive(item.href) ? "text-[#FF5630]" : ""
                }`}
              >
                <span className="font-display text-xs text-[#FF5630]">0{i + 1}</span>
                <span className="font-display text-2xl tracking-[-0.02em]">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
