"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Cpu,
  FileDown,
  Globe,
  Layers,
  LineChart,
  ShieldAlert,
  Thermometer,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { IOT_DATA_LOGGER_STUDY } from "@/data/case-studies/iot-data-logger";
import KeyOutcomesStrip from "./KeyOutcomesStrip";
import {
  IotArchitectureDiagram,
  IotPrototypeDashboardDiagram,
} from "./IotLoggerDiagrams";

const STEP_ICONS = [Thermometer, Cpu, Cloud, LineChart];

export default function IotLoggerCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const study = IOT_DATA_LOGGER_STUDY[lang];
  const { profile, nav } = PORTFOLIO_COPY[lang];

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#181D24]">
      {/* Sticky Minimal Case Study Header */}
      <header className="sticky top-0 z-40 border-b border-[#181D24]/[0.07] bg-[#F5F3EF]/92 backdrop-blur-md">
        <div className="editorial-container flex h-[72px] items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label={nav.homeAria}
              className="inline-flex items-center transition-transform duration-200 hover:scale-[1.03] hover:opacity-90"
            >
              <BrandLogo size={36} priority />
            </Link>
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-[#181D24]/15 sm:inline-block"
            />
            <Link
              href="/#proyek"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#4E5563] transition-colors hover:text-[#181D24]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span>{study.backToPortfolio}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              role="group"
              aria-label={nav.langSwitchAria}
              className="inline-flex items-center rounded-full border border-[#181D24]/12 bg-white p-0.5 text-[11px] font-semibold tracking-[0.06em]"
            >
              <Globe
                className="ml-2 mr-1 hidden h-3 w-3 text-[#747B8A] sm:block"
                strokeWidth={1.75}
              />
              {(["id", "en"] as Language[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                      active
                        ? "bg-[#181D24] text-white"
                        : "text-[#5B6270] hover:text-[#181D24]"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <a
              href={profile.cvPath}
              download={profile.cvDownloadName}
              className="hidden items-center gap-1.5 rounded-full bg-[#181D24] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#4F56B8] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{study.downloadCv}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: HERO */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-14 sm:py-20">
          <div className="editorial-container">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F56B8]">
                {study.kicker}
              </p>

              <h1 className="font-editorial mt-3 text-[1.95rem] leading-[1.15] font-medium tracking-[-0.015em] text-[#181D24] sm:text-[2.75rem] lg:text-[3.1rem]">
                {study.title}
              </h1>

              <p className="mt-5 max-w-3xl text-[15.5px] leading-[1.72] text-[#4E5563] sm:text-[17px]">
                {study.subtitle}
              </p>
            </motion.div>

            {/* Metadata Cards */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <Cpu className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {study.metadata.statusLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-relaxed font-medium text-[#181D24]">
                  {study.metadata.statusValue}
                </p>
              </div>

              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <ClipboardCheck className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {study.metadata.roleLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-relaxed font-medium text-[#181D24]">
                  {study.metadata.roleValue}
                </p>
              </div>

              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <Layers className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {study.metadata.componentsLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-relaxed font-medium text-[#181D24]">
                  {study.metadata.componentsValue}
                </p>
              </div>
            </motion.div>

            {/* Executive Summary */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 rounded-2xl border-l-[3px] border-[#4F56B8] bg-white px-6 py-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.06)]"
            >
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                {study.executiveSummaryLabel}
              </p>
              <p className="mt-2 text-[14.5px] leading-[1.75] text-[#2D3340] sm:text-[15.5px]">
                {study.executiveSummary}
              </p>
            </motion.div>

            {/* Key Outcomes Strip */}
            <KeyOutcomesStrip
              label={study.keyOutcomes.label}
              items={study.keyOutcomes.items}
            />
          </div>
        </section>

        {/* SECTION 2: ARSITEKTUR & ALUR KERJA SISTEM (4-STAGE HORIZONTAL FLOW) */}
        <section className="border-b border-[#181D24]/[0.07] bg-white py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{study.workflow.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.6rem] leading-[1.2] font-medium tracking-[-0.012em] text-[#181D24] sm:text-[2.1rem]">
                {study.workflow.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#4E5563]">
                {study.workflow.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {study.workflow.steps.map((step, idx) => {
                const Icon = STEP_ICONS[idx] ?? Cpu;
                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex flex-col rounded-2xl border border-[#181D24]/[0.08] bg-[#FAF9F6] p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9ECFA] text-[#4F56B8]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#4F56B8]">
                        {step.number}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#0F766E]">
                      {step.tag}
                    </p>
                    <h3 className="mt-1.5 text-[16px] leading-snug font-semibold text-[#181D24]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                      {step.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: NILAI TAMBAH & PERSPEKTIF VALIDASI (2 COLUMNS) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{study.valueSection.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.6rem] leading-[1.2] font-medium tracking-[-0.012em] text-[#181D24] sm:text-[2.1rem]">
                {study.valueSection.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Left Column: Efficiency & Technical Advantages */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 sm:p-8"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9ECFA] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#4F56B8]">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
                  {study.valueSection.leftBadge}
                </span>

                <h3 className="font-editorial mt-4 text-[1.3rem] font-medium text-[#181D24] sm:text-[1.45rem]">
                  {study.valueSection.leftTitle}
                </h3>

                <ul className="mt-6 space-y-5">
                  {study.valueSection.leftPoints.map((point) => (
                    <li
                      key={point.title}
                      className="flex items-start gap-3 rounded-xl border border-[#181D24]/[0.06] bg-[#FAF9F6] p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                        strokeWidth={2}
                      />
                      <div>
                        <p className="text-[14.5px] font-semibold text-[#181D24]">
                          {point.title}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-[1.68] text-[#4E5563]">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Right Column: GxP / Pharmaceutical Readiness */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.42,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#B45309]/25 bg-[#FFFDF9] p-6 sm:p-8"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#B45309]">
                  <ShieldAlert className="h-3.5 w-3.5" strokeWidth={2} />
                  {study.valueSection.rightBadge}
                </span>

                <h3 className="font-editorial mt-4 text-[1.3rem] font-medium text-[#181D24] sm:text-[1.45rem]">
                  {study.valueSection.rightTitle}
                </h3>

                <p className="mt-3 text-[14px] leading-[1.7] text-[#4E5563]">
                  {study.valueSection.rightIntro}
                </p>

                <ul className="mt-5 space-y-3.5">
                  {study.valueSection.rightChecklist.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-[#B45309]/15 bg-white p-4"
                    >
                      <p className="text-[14px] font-semibold text-[#181D24]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.65] text-[#4E5563]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[#B45309]/15 pt-4 text-[13px] leading-[1.65] font-medium text-[#7C4A03]">
                  {study.valueSection.rightSummary}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 4: SLOT ILUSTRASI / DOKUMENTASI PROTOTIPE */}
        <section className="border-b border-[#181D24]/[0.07] bg-white py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{study.visuals.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.6rem] leading-[1.2] font-medium tracking-[-0.012em] text-[#181D24] sm:text-[2.1rem]">
                {study.visuals.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#4E5563]">
                {study.visuals.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="flex flex-col">
                <IotArchitectureDiagram lang={lang} />
                <div className="mt-4 px-1">
                  <h3 className="text-[15.5px] font-semibold text-[#181D24]">
                    {study.visuals.diagram1Title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                    {study.visuals.diagram1Caption}
                  </p>
                </div>
              </div>

              <div className="flex flex-col">
                <IotPrototypeDashboardDiagram lang={lang} />
                <div className="mt-4 px-1">
                  <h3 className="text-[15.5px] font-semibold text-[#181D24]">
                    {study.visuals.diagram2Title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                    {study.visuals.diagram2Caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: FOOTER NAVIGASI */}
        <section className="bg-[#181D24] py-14 text-white sm:py-16">
          <div className="editorial-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#A5ADF0]">
                {study.footerNav.eyebrow}
              </p>
              <p className="font-editorial mt-2 text-[1.45rem] font-medium tracking-[-0.01em] text-white sm:text-[1.75rem]">
                {study.footerNav.ctaLabel}
              </p>
            </div>

            <Link
              href="/#proyek"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>{study.footerNav.backAllStudies}</span>
              <ArrowRight className="h-3.5 w-3.5 opacity-60" strokeWidth={2} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
