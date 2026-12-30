"use client";

import { useEffect, useState } from "react";
import { ArrowRight, FileDown, Globe, Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";

function LanguageSwitcher({
  lang,
  setLang,
  ariaLabel,
  compact = false,
}: {
  lang: Language;
  setLang: (next: Language) => void;
  ariaLabel: string;
  compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center rounded-lg border border-[#181D24]/12 bg-white/85 p-0.5 shadow-2xs ${
        compact ? "gap-0.5" : "gap-1"
      }`}
    >
      {!compact && (
        <Globe
          aria-hidden="true"
          className="ml-1.5 h-3.5 w-3.5 text-[#747B8A]"
          strokeWidth={1.75}
        />
      )}
      {(["id", "en"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              active
                ? "bg-[#181D24] text-white"
                : "text-[#4E5563] hover:text-[#181D24]"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const [activeId, setActiveId] = useState<string>("beranda");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = copy.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [copy.navItems]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#181D24]/[0.07] bg-[#F5F3EF]/85 backdrop-blur-md">
      <div className="editorial-container flex h-[72px] items-center justify-between gap-4">
        {/* Left: Personal Branding Logo */}
        <a
          href="#beranda"
          aria-label={copy.nav.homeAria}
          className="inline-flex items-center transition-transform duration-200 hover:scale-[1.03] hover:opacity-90"
        >
          <BrandLogo size={38} priority />
        </a>

        {/* Center: Desktop Uppercase Tracked Navigation */}
        <nav
          aria-label={copy.nav.mainNavAria}
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {copy.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-[#181D24]"
                    : "text-[#4E5563] hover:text-[#181D24]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#666ED4] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Language Switcher + Primary Dark Pill CTA (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher
            lang={lang}
            setLang={setLang}
            ariaLabel={copy.nav.langSwitchAria}
          />
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C] lg:px-5"
          >
            <span>{copy.nav.contactCta}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>

        {/* Mobile Right Controls: Compact Language Switcher + Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher
            lang={lang}
            setLang={setLang}
            ariaLabel={copy.nav.langSwitchAria}
            compact
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? copy.nav.closeMenuAria : copy.nav.openMenuAria
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#181D24] transition-colors hover:bg-[#181D24]/[0.06]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#181D24]/[0.08] bg-[#F5F3EF]/98 backdrop-blur-md md:hidden"
        >
          <div className="editorial-container flex flex-col gap-1 py-4">
            {copy.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "bg-[#E9ECFA]/80 text-[#4F56B8]"
                      : "text-[#181D24] hover:bg-[#181D24]/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#666ED4]"
                    />
                  )}
                </a>
              );
            })}

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#181D24]/[0.08] pt-4 sm:grid-cols-2">
              <a
                href="#kontak"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#181D24] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C]"
              >
                <span>{copy.nav.contactCta}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
              <a
                href={copy.profile.cvPath}
                download={copy.profile.cvDownloadName}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#181D24]/20 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
              >
                <FileDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{copy.nav.downloadCv}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
