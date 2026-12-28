"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5F0E6]/92 backdrop-blur-md border-b border-[#C8B48A]/65 shadow-[0_2px_16px_rgba(30,59,47,0.05)]"
          : "bg-[#F5F0E6]/80 backdrop-blur-sm border-b border-[#C8B48A]/35"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 sm:h-[4.25rem] items-center justify-between gap-4">
          {/* Brand / Name */}
          <a
            href="#beranda"
            id="nav-brand-home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3B2F] rounded-sm"
          >
            <span
              className="flex h-9 w-9 items-center justify-center border border-[#1E3B2F] bg-[#1E3B2F] font-mono text-xs font-semibold tracking-wider text-[#F5F0E6] transition-colors group-hover:bg-[#F5F0E6] group-hover:text-[#1E3B2F]"
              aria-hidden="true"
            >
              SW
            </span>
            <div className="flex flex-col">
              <span className="text-[15px] font-bold tracking-[-0.02em] text-[#1E3B2F] leading-none">
                {PROFILE.name}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C6E63] leading-none">
                Validation &amp; Qualification
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  id={`nav-link-${id}`}
                  className={`relative px-3 py-2 text-[13px] font-medium transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3B2F] ${
                    isActive
                      ? "text-[#1E3B2F]"
                      : "text-[#42584D] hover:text-[#1E3B2F]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3 bottom-0.5 h-[1.5px] bg-[#1E3B2F] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.cvHref}
              download="CV-Siswanto-Validation-Qualification.pdf"
              id="nav-download-cv"
              className="inline-flex h-10 items-center gap-1.5 sm:gap-2 whitespace-nowrap border border-[#1E3B2F] bg-[#1E3B2F] px-3 sm:px-4 text-xs sm:text-[13px] font-semibold text-[#F5F0E6] transition-all duration-200 hover:bg-[#294E3E] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3B2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E6]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              id="nav-mobile-toggle"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden h-10 w-10 shrink-0 items-center justify-center border border-[#C8B48A] bg-[#FBF8F2] text-[#1E3B2F] transition-colors hover:bg-[#ECE4D5]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-[#C8B48A]/60 bg-[#FBF8F2] px-5 py-4 shadow-md">
          <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-[#C8B48A]/35">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-sm font-medium text-[#1E3B2F] hover:text-[#7F8C6A] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#7F8C6A]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
