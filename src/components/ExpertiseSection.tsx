"use client";

import { useState } from "react";
import { EXPERTISE_LIST } from "@/data/portfolio";

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState<string>(EXPERTISE_LIST[0].id);
  const current =
    EXPERTISE_LIST.find((item) => item.id === activeId) ?? EXPERTISE_LIST[0];

  return (
    <section id="keahlian" className="bg-[var(--color-paper)] pb-16 sm:pb-22 lg:pb-26">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="rule-heavy pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-end mb-10 sm:mb-12">
            <h2 className="lg:col-span-7 editorial-display text-[clamp(2.35rem,4.4vw,3.5rem)] leading-[0.98]">
              Keahlian inti
            </h2>
            <p className="lg:col-span-5 text-[17px] leading-[1.55] text-[var(--color-ink-2)]">
              Empat bidang praktik yang menopang kepatuhan fasilitas, proses
              sterilisasi, dokumentasi mutu, dan pengolahan data validasi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Ruled Switcher List */}
            <div
              role="tablist"
              aria-label="Daftar keahlian inti"
              className="lg:col-span-5 border-t border-[var(--color-ink)] divide-y divide-[var(--color-rule)]"
            >
              {EXPERTISE_LIST.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    id={`expertise-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`expertise-panel-${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left py-5 px-4 border-l-[3px] transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                      isSelected
                        ? "border-l-[var(--color-accent)] bg-[var(--color-paper-2)] text-[var(--color-ink)]"
                        : "border-l-transparent bg-transparent text-[var(--color-ink-2)] hover:bg-[var(--color-paper-2)]/60 hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span className="editorial-display block text-[1.45rem] sm:text-[1.6rem] leading-[1.08]">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Paper-2 Editorial Well */}
            <div
              id={`expertise-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`expertise-tab-${current.id}`}
              className="lg:col-span-7 bg-[var(--color-paper-2)] border-t border-[var(--color-rule-2)] p-6 sm:p-9 lg:p-10"
            >
              <h3 className="editorial-display text-[1.75rem] sm:text-[2.1rem] leading-[1.04]">
                {current.title}
              </h3>

              <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.62] text-[var(--color-ink)]">
                {current.summary}
              </p>

              <dl className="mt-7 pt-2 border-t border-[var(--color-rule-2)] divide-y divide-[var(--color-rule)]">
                {current.scope.map((entry) => (
                  <div
                    key={entry.label}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5"
                  >
                    <dt className="sm:col-span-4 editorial-ui text-[15px] text-[var(--color-ink)]">
                      {entry.label}
                    </dt>
                    <dd className="sm:col-span-8 text-[16px] leading-[1.6] text-[var(--color-ink-2)]">
                      {entry.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-5 border-t border-[var(--color-rule-2)]">
                <p className="editorial-ui text-sm text-[var(--color-muted)]">
                  Cakupan peralatan dan perangkat
                </p>
                <p className="mt-1.5 text-[16px] leading-[1.55] text-[var(--color-ink)]">
                  {current.equipment}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
