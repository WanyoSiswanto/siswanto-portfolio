"use client";

import { useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-paper)]/95 backdrop-blur-sm border-b border-[var(--color-rule)]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            id="nav-brand-home"
            aria-label="Siswanto, beranda"
            className="editorial-display text-2xl leading-none tracking-[-0.02em] text-[var(--color-ink)] no-underline"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`nav-link-${item.href.replace("#", "")}`}
                className="editorial-ui text-[15px] text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)] transition-[color] duration-150"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.cvHref}
              download="CV-Siswanto-Validation-Qualification.pdf"
              id="nav-download-cv"
              className="editorial-ui text-[15px] editorial-link"
            >
              Unduh CV
            </a>
          </nav>

          <div className="flex md:hidden items-center gap-4">
            <a
              href={PROFILE.cvHref}
              download="CV-Siswanto-Validation-Qualification.pdf"
              id="nav-download-cv-mobile"
              className="editorial-ui text-sm editorial-link whitespace-nowrap"
            >
              Unduh CV
            </a>
            <button
              type="button"
              id="nav-mobile-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="editorial-ui h-10 px-3 border border-[var(--color-ink)] bg-transparent text-sm text-[var(--color-ink)] cursor-pointer transition-[background-color,color] duration-150 hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
            >
              {menuOpen ? "Tutup" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-5 py-3"
        >
          <ul className="divide-y divide-[var(--color-rule)]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="editorial-ui block py-3.5 text-base text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)] transition-[color] duration-150"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
