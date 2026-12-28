"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "expertise", "works", "contact"];
    const elements = ids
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
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3.5 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div
          className={`flex h-14 sm:h-[3.75rem] items-center justify-between gap-3 rounded-full border px-3.5 sm:px-5 transition-all duration-300 ${
            scrolled
              ? "border-white/15 bg-[#0F1B29]/92 backdrop-blur-xl shadow-[0_14px_40px_rgba(5,10,18,0.52)]"
              : "border-white/12 bg-[#0F1B29]/78 backdrop-blur-md shadow-[0_8px_28px_rgba(5,10,18,0.35)]"
          }`}
        >
          {/* Left: Brand Name */}
          <a
            href="#hero"
            id="nav-brand-home"
            className="group flex items-center gap-2.5 shrink-0 pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B4B] rounded-full"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C89B4B]/60 bg-[#C89B4B]/15 font-mono text-[11px] font-bold tracking-wider text-[#C89B4B] transition-colors group-hover:bg-[#C89B4B] group-hover:text-[#0F1B29]"
              aria-hidden="true"
            >
              SW
            </span>
            <span className="text-[15px] sm:text-base font-bold tracking-[-0.02em] text-white">
              {PROFILE.name}
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive =
                activeId === targetId ||
                (targetId === "experience" && activeId === "works");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  id={`nav-link-${targetId}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B4B] ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Gold Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.cvHref}
              download="CV-Siswanto-Validation-Qualification.pdf"
              id="nav-download-cv"
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-[#C89B4B] px-3.5 sm:px-5 text-xs sm:text-[13px] font-bold text-[#0F1B29] transition-all duration-200 hover:bg-[#D8AD5E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1B29]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              id="nav-mobile-toggle"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/12 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-2.5 overflow-hidden rounded-2xl border border-white/15 bg-[#0F1B29]/95 backdrop-blur-xl px-4 py-3 shadow-2xl"
            >
              <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-white/10">
                {NAV_ITEMS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 text-sm font-medium text-slate-100 hover:text-[#C89B4B] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#C89B4B]/80">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
