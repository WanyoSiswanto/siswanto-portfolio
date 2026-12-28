"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Cog,
  FileCheck2,
  Flame,
  ShieldCheck,
  Wind,
} from "lucide-react";
import { VALIDATION_TABS } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const TAB_ICONS: Record<string, typeof Flame> = {
  sterilisasi: Flame,
  hvac: Wind,
  peralatan: Cog,
  fatsat: FileCheck2,
};

export function ValidationScopeTabs() {
  const [activeId, setActiveId] = useState<string>(VALIDATION_TABS[0].id);
  const current =
    VALIDATION_TABS.find((tab) => tab.id === activeId) ?? VALIDATION_TABS[0];

  return (
    <section
      id="pengujian"
      className="scroll-mt-20 border-b border-[#C8B48A]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Cakupan Pengujian & Validasi"
            title="Ruang Lingkup Teknis Kualifikasi Farmasi"
            description="Pilih kategori pengujian untuk meninjau parameter kritis, standar acuan, dan luaran dokumentasi yang biasa ditangani."
          />
        </Reveal>

        <Reveal delayMs={60}>
          {/* Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Kategori pengujian dan validasi farmasi"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-6"
          >
            {VALIDATION_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id] ?? ShieldCheck;
              const isSelected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  id={`validation-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`validation-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`flex items-center gap-2.5 border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3B2F] ${
                    isSelected
                      ? "border-[#1E3B2F] bg-[#1E3B2F] text-[#F5F0E6] shadow-[3px_3px_0_rgba(200,180,138,0.5)]"
                      : "border-[#C8B48A]/80 bg-[#FBF8F2] text-[#1E3B2F] hover:border-[#1E3B2F]/55 hover:bg-[#ECE4D5]/70"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-[#C8B48A]" : "text-[#7F8C6A]"
                    }`}
                    strokeWidth={1.8}
                  />
                  <span className="text-xs sm:text-[13px] font-semibold leading-snug">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            key={current.id}
            id={`validation-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`validation-tab-${current.id}`}
            className="animate-panel-enter border border-[#C8B48A] bg-[#FBF8F2]"
          >
            {/* Panel Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#C8B48A]/55 bg-[#ECE4D5]/55 px-6 sm:px-8 py-4">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#1E3B2F]">
                {current.code}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {current.standards.map((standard) => (
                  <span
                    key={standard}
                    className="border border-[#C8B48A] bg-[#FBF8F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#324A3F]"
                  >
                    {standard}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Parameters Grid */}
                <div className="lg:col-span-8">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#324A3F] mb-6">
                    {current.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {current.parameters.map((param, idx) => (
                      <div
                        key={param.title}
                        className="border border-[#C8B48A]/65 bg-[#F5F0E6]/65 p-5"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#7F8C6A]">
                            PARAM 0{idx + 1}
                          </span>
                          <span className="h-1 w-4 bg-[#C8B48A]" aria-hidden="true" />
                        </div>
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#1E3B2F] leading-snug">
                          {param.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-[13px] leading-[1.65] text-[#42584D]">
                          {param.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables Side Column */}
                <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#C8B48A]/55 pt-6 lg:pt-0 lg:pl-8">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7F8C6A] mb-4">
                      Luaran &amp; Dokumentasi
                    </p>
                    <ul className="space-y-3.5">
                      {current.deliverables.map((doc) => (
                        <li
                          key={doc}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E3B2F]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 mt-1 shrink-0 text-[#7F8C6A]"
                            strokeWidth={2}
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border border-[#C8B48A]/65 bg-[#ECE4D5]/55 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C6E63]">
                      Prinsip Pelaksanaan
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#324A3F]">
                      Setiap pengujian dijalankan mengacu pada protokol disetujui,
                      instrumen terkalibrasi tertelusur, serta pencatatan data
                      mentah sesuai kaidah ALCOA+.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
