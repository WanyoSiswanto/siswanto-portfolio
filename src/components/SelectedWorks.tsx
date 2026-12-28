"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Info,
  Layers,
  X,
} from "lucide-react";
import { WORK_HIGHLIGHTS, type WorkHighlightItem } from "@/data/portfolio";
import { LinkedInIcon } from "./LinkedInIcon";

export function SelectedWorks() {
  const [selected, setSelected] = useState<WorkHighlightItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="works"
      className="scroll-mt-24 bg-[#FFFFFF] text-[#111827] py-20 sm:py-24 lg:py-28"
    >
      {/* Experience anchor placed cleanly at top of this section for Navbar "Experience" link */}
      <div id="experience" className="scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12"
        >
          <div>
            <div className="inline-flex items-center rounded-full border border-[#C89B4B]/45 bg-[#C89B4B]/10 px-4 py-1.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6F22]">
                03 // WORKS &amp; EXPERIENCE
              </span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-[-0.03em] text-[#111827] leading-tight">
              Selected Works &amp; Career Highlights
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] lg:max-w-md">
            Klik setiap baris untuk membuka rincian tanggung jawab, cakupan
            validasi, inisiatif digitalisasi, maupun seri edukasi LinkedIn.
          </p>
        </motion.div>

        {/* Editorial Table Rows */}
        <div className="border-t border-slate-200 divide-y divide-slate-200">
          {WORK_HIGHLIGHTS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              id={`work-row-${item.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelected(item)}
              className="group w-full text-left py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors duration-200 hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B4B] cursor-pointer"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center">
                {/* Index + Title */}
                <div className="md:col-span-6 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#9A6F22] pt-1 shrink-0">
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-[1.2rem] font-bold tracking-[-0.015em] text-[#111827] group-hover:text-[#0F1B29] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#4B5563] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Category Pill */}
                <div className="md:col-span-3 pl-8 md:pl-0">
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] group-hover:bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#374151] transition-colors">
                    {item.category}
                  </span>
                </div>

                {/* Period + Diagonal Arrow */}
                <div className="md:col-span-3 pl-8 md:pl-0 flex items-center justify-between md:justify-end gap-4">
                  <span className="font-mono text-xs sm:text-[13px] font-semibold text-[#111827]">
                    {item.period}
                  </span>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] transition-all duration-200 group-hover:border-[#C89B4B] group-hover:bg-[#C89B4B] group-hover:text-[#0F1B29]"
                    aria-hidden="true"
                  >
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal / Drawer */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1B29]/75 backdrop-blur-sm p-0 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#111827] shadow-2xl border border-slate-200"
            >
              {/* Modal Top Header (Executive Dark Strip) */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#0F1B29] text-white px-6 sm:px-8 py-5 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#C89B4B]">
                    <span>{selected.index}</span>
                    <span className="text-white/30">/</span>
                    <span>{selected.category}</span>
                    <span className="text-white/30">/</span>
                    <span className="text-slate-300">{selected.period}</span>
                  </div>
                  <h3
                    id="work-modal-title"
                    className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-white leading-snug"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  id="work-modal-close"
                  aria-label="Tutup detail"
                  onClick={() => setSelected(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-[#C89B4B] hover:text-[#0F1B29] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 sm:px-8 py-6 sm:py-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A6F22] mb-2">
                  {selected.type === "project" ? (
                    <Layers className="h-3.5 w-3.5" strokeWidth={2} />
                  ) : selected.type === "education" ? (
                    <LinkedInIcon className="h-3.5 w-3.5" strokeWidth={2} />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5" strokeWidth={2} />
                  )}
                  <span>Ringkasan</span>
                </div>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#374151]">
                  {selected.overview}
                </p>

                {/* Honest Disclaimer for Personal Project */}
                {selected.disclaimer ? (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#C89B4B]/45 bg-[#C89B4B]/10 p-4">
                    <Info
                      className="h-4 w-4 mt-0.5 shrink-0 text-[#9A6F22]"
                      strokeWidth={2.2}
                    />
                    <p className="text-xs leading-relaxed text-[#374151]">
                      {selected.disclaimer}
                    </p>
                  </div>
                ) : null}

                {/* Detailed Bullet Points */}
                <div className="mt-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5563] mb-3.5">
                    {selected.type === "career"
                      ? "Tanggung Jawab & Pencapaian Utama"
                      : "Poin Utama & Cakupan"}
                  </p>
                  <ul className="space-y-3">
                    {selected.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm leading-[1.7] text-[#1F2937]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 mt-1 shrink-0 text-[#C89B4B]"
                          strokeWidth={2.2}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Curated LinkedIn Topics (if present) */}
                {selected.linkedInTopics ? (
                  <div className="mt-6 space-y-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5563]">
                      Topik Pilihan Seri Edukasi
                    </p>
                    {selected.linkedInTopics.map((topic) => (
                      <div
                        key={topic.title}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4"
                      >
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9A6F22]">
                          {topic.topic}
                        </span>
                        <h4 className="mt-1 text-sm font-bold text-[#111827]">
                          {topic.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {topic.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Technical Tags */}
                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-[#F5F7FA] px-3 py-1 font-mono text-[11px] font-medium text-[#0F1B29]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* External Link or Close Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  {selected.externalLink ? (
                    <a
                      href={selected.externalLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C89B4B] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0F1B29] hover:bg-[#D8AD5E] transition-colors"
                    >
                      <LinkedInIcon className="h-4 w-4" strokeWidth={2} />
                      <span>{selected.externalLink.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#4B5563]">
                      Tekan ESC atau klik luar modal untuk menutup
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
