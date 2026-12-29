"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";

export default function ExpertiseSection() {
  const { lang } = useLanguage();
  const { expertise } = PORTFOLIO_COPY[lang];

  return (
    <section
      id="keahlian"
      className="border-b border-[#181D24]/[0.06] bg-[#F5F3EF] py-20 sm:py-24"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">{expertise.eyebrow}</p>
            <h2 className="font-editorial mt-2.5 text-[1.85rem] leading-[1.12] font-medium tracking-[-0.018em] text-[#181D24] sm:text-[2.45rem]">
              {expertise.heading}
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-[1.65] text-[#4E5563]">
            {expertise.intro}
          </p>
        </div>

        {/* Numbered 01-04 Editorial Grid */}
        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {expertise.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#181D24]/[0.07] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#181D24]/[0.08] pb-4">
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#4F56B8]">
                    {pillar.number}
                  </span>
                  <span className="text-[11px] font-medium text-[#747B8A]">
                    {expertise.pillarTag}
                  </span>
                </div>

                <h3 className="font-editorial mt-5 text-[1.35rem] leading-snug font-semibold text-[#181D24]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#747B8A]">
                  {pillar.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-[#4E5563]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#666ED4]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#181D24]/[0.07] pt-5">
                {pillar.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-[#E9ECFA]/75 px-3 py-1 text-[11.5px] font-medium text-[#4F56B8]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Regulatory Training Block */}
        <div className="mt-10 rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#181D24]/[0.08] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                {expertise.certificationsEyebrow}
              </p>
              <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#181D24] sm:text-2xl">
                {expertise.certificationsTitle}
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#747B8A]">
              {expertise.certificationsNote}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {expertise.certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-start gap-3.5 rounded-xl border border-[#181D24]/[0.07] bg-[#F8F7F4] p-4 sm:p-5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                  <Award className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[14.5px] font-semibold text-[#181D24]">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11.5px] text-[#4F56B8]">
                    {cert.issuer} · {cert.period}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#4E5563]">
                    {cert.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
