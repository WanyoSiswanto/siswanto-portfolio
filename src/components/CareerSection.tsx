"use client";

import { motion } from "framer-motion";
import { CAREER_HISTORY } from "@/data/portfolio";

export default function CareerSection() {
  return (
    <section
      id="pengalaman"
      className="border-b border-[#181D24]/[0.06] bg-[#F8F7F4] py-20 sm:py-24"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="eyebrow-label">PERJALANAN KARIER</p>
          <h2 className="font-editorial mt-2.5 text-[1.85rem] leading-[1.12] font-medium tracking-[-0.018em] text-[#181D24] sm:text-[2.45rem]">
            Pengalaman Industri Farmasi
          </h2>
          <p className="mt-3 text-[15px] leading-[1.68] text-[#4E5563]">
            Rekam jejak lebih dari 12 tahun menangani kualifikasi peralatan,
            sarana penunjang, validasi proses &amp; sterilisasi, serta
            dokumentasi mutu CPOB/GMP secara berkesinambungan.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-11 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-[#181D24]/12 sm:space-y-7 sm:before:left-[15px]">
          {CAREER_HISTORY.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-9 sm:pl-12"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute top-7 left-[5px] flex h-[13px] w-[13px] items-center justify-center rounded-full border-2 sm:left-[9px] ${
                  entry.isCurrent
                    ? "border-[#666ED4] bg-[#666ED4] ring-4 ring-[#E9ECFA]"
                    : "border-[#181D24]/30 bg-white"
                }`}
              />

              {/* Experience Card */}
              <div className="rounded-2xl border border-[#181D24]/[0.07] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-editorial text-xl font-semibold text-[#181D24] sm:text-[1.4rem]">
                        {entry.company}
                      </h3>
                      {entry.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9ECFA] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#22A06B]"
                          />
                          Saat Ini
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[14.5px] font-semibold text-[#4F56B8]">
                      {entry.role}
                    </p>
                  </div>

                  <p className="font-mono text-xs font-medium text-[#747B8A] sm:pt-1 sm:text-right">
                    {entry.period}
                  </p>
                </div>

                <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#4E5563]">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#181D24]/[0.07] pt-4">
                  {entry.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-[#4E5563]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#666ED4]/75"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#181D24]/[0.08] bg-[#F5F3EF] px-3 py-1 text-[11.5px] font-medium text-[#4E5563]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
