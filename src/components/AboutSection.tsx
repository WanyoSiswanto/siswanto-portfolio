"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Database,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { HeroMetric } from "@/data/portfolio";
import { PORTFOLIO_COPY } from "@/data/translations";

function MetricIcon({ icon }: { icon: HeroMetric["icon"] }) {
  switch (icon) {
    case "shield":
      return <ShieldCheck className="h-5 w-5" strokeWidth={1.65} />;
    case "building":
      return <Building2 className="h-5 w-5" strokeWidth={1.65} />;
    case "graduation":
      return <GraduationCap className="h-5 w-5" strokeWidth={1.65} />;
    case "database":
      return <Database className="h-5 w-5" strokeWidth={1.65} />;
  }
}

export default function AboutSection() {
  const { lang } = useLanguage();
  const { about } = PORTFOLIO_COPY[lang];

  return (
    <section
      id="tentang"
      className="border-b border-[#181D24]/[0.06] bg-[#F5F3EF] py-20 sm:py-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Bio Statement & Authentic Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="eyebrow-label">{about.eyebrow}</p>

            <h2 className="font-editorial mt-3 text-[1.6rem] leading-[1.24] font-medium tracking-[-0.012em] text-[#181D24] sm:text-[2.05rem]">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.72] text-[#4E5563]">
              <p>
                {about.paragraph1.beforeSmk}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph1.smk}
                </span>
                {about.paragraph1.afterSmk}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph1.rohto}
                </span>
                ,{" "}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph1.meprofarm}
                </span>
                {about.paragraph1.beforeHoli}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph1.holi}
                </span>
                {about.paragraph1.afterHoli}
              </p>

              <p>
                {about.paragraph2.beforeUnikom}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph2.unikom}
                </span>
                {about.paragraph2.afterUnikom}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph2.refocus}
                </span>
                {about.paragraph2.afterRefocus}
                <span className="font-medium text-[#181D24]">
                  {about.paragraph2.skills}
                </span>
                {about.paragraph2.afterSkills}
              </p>
            </div>

            {/* Compact Personal Readiness & Attributes Strip */}
            <div className="mt-8 rounded-2xl border border-[#181D24]/[0.07] bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                {about.readinessTitle}
              </p>
              <dl className="mt-4 divide-y divide-[#181D24]/[0.07]">
                {about.attributes.map((attr) => (
                  <div
                    key={attr.label}
                    className="grid grid-cols-1 gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#747B8A] sm:col-span-4">
                      {attr.label}
                    </dt>
                    <dd className="text-[13.5px] leading-relaxed text-[#181D24] sm:col-span-8">
                      {attr.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Right Column: Reference-Style Icon-Badged Metric Stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            <div className="space-y-4">
              {about.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-start gap-4 rounded-2xl border border-[#181D24]/[0.07] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                    <MetricIcon icon={metric.icon} />
                  </div>
                  <div>
                    <p className="font-editorial text-[26px] leading-[1.08] font-semibold tracking-[-0.015em] text-[#181D24]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#181D24]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#747B8A]">
                      {metric.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Education Ledger Card */}
            <div className="rounded-2xl border border-[#181D24]/[0.07] bg-[#EFECE6]/75 p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                {about.educationTitle}
              </p>
              <ul className="mt-4 space-y-4">
                {about.education.map((edu) => (
                  <li
                    key={edu.institution}
                    className="border-l-2 border-[#666ED4]/45 pl-3.5"
                  >
                    <p className="text-[13.5px] font-semibold text-[#181D24]">
                      {edu.program}
                    </p>
                    <p className="text-[12.5px] font-medium text-[#4E5563]">
                      {edu.institution} ·{" "}
                      <span className="text-[#747B8A]">{edu.period}</span>
                    </p>
                    {edu.note && (
                      <p className="mt-1 text-[12px] leading-relaxed text-[#747B8A]">
                        {edu.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
