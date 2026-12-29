"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";

export default function InsightsSection() {
  const { lang } = useLanguage();
  const { insights, profile } = PORTFOLIO_COPY[lang];

  return (
    <section
      id="tulisan"
      className="border-b border-[#181D24]/[0.06] bg-[#F8F7F4] py-20 sm:py-24"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">{insights.eyebrow}</p>
            <h2 className="font-editorial mt-2.5 text-[1.85rem] leading-[1.12] font-medium tracking-[-0.018em] text-[#181D24] sm:text-[2.45rem]">
              {insights.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#4E5563]">
              {insights.intro}
            </p>
          </div>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F56B8] transition-colors hover:text-[#181D24]"
          >
            <span>{insights.readOnLinkedinCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>
        </div>

        {/* 3 Compact Editorial Insight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {insights.items.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#181D24]/[0.16] hover:shadow-[0_14px_30px_-14px_rgba(24,29,36,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                    <BookOpen className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>{item.series}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#747B8A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F56B8]"
                    strokeWidth={1.75}
                  />
                </div>

                <h3 className="font-editorial mt-3.5 text-[1.2rem] leading-snug font-semibold text-[#181D24] transition-colors group-hover:text-[#4F56B8]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#181D24]/[0.07] pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F5F3EF] px-2.5 py-0.5 text-[11px] font-medium text-[#4E5563]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
