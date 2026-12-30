"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  FileDown,
  Globe,
  Layers,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { EQUIPMENT_LIFECYCLE_STUDY } from "@/data/case-studies/equipment-lifecycle";
import {
  ChangeImpactCurveDiagram,
  QualificationTimelineDiagram,
} from "@/components/case-studies/EquipmentLifecycleDiagrams";
import KeyOutcomesStrip from "@/components/case-studies/KeyOutcomesStrip";

function CompactLangToggle({
  lang,
  setLang,
  ariaLabel,
}: {
  lang: Language;
  setLang: (next: Language) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-0.5 rounded-lg border border-[#181D24]/12 bg-white/85 p-0.5 shadow-2xs"
    >
      <Globe
        aria-hidden="true"
        className="ml-1.5 hidden h-3.5 w-3.5 text-[#747B8A] sm:block"
        strokeWidth={1.75}
      />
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

export default function EquipmentLifecycleCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const siteCopy = PORTFOLIO_COPY[lang];
  const cs = EQUIPMENT_LIFECYCLE_STUDY[lang];

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#181D24]">
      {/* Sticky Case Study Header */}
      <header className="sticky top-0 z-40 border-b border-[#181D24]/[0.07] bg-[#F5F3EF]/90 backdrop-blur-md">
        <div className="editorial-container flex h-[72px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label={siteCopy.nav.homeAria}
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
              <span>{cs.backToPortfolio}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <CompactLangToggle
              lang={lang}
              setLang={setLang}
              ariaLabel={siteCopy.nav.langSwitchAria}
            />
            <a
              href={siteCopy.profile.cvPath}
              download={siteCopy.profile.cvDownloadName}
              className="hidden items-center gap-2 rounded-lg bg-[#181D24] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{cs.downloadCv}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: HERO */}
        <section className="relative overflow-hidden border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,#E2E5F8_0%,transparent_72%)] opacity-60"
          />

          <div className="editorial-container relative">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <p className="eyebrow-label">{cs.kicker}</p>
              <h1 className="font-editorial mt-3.5 text-[2.1rem] leading-[1.1] font-medium tracking-[-0.02em] text-[#181D24] sm:text-[2.9rem] lg:text-[3.35rem]">
                {cs.title}
              </h1>
              <p className="mt-5 text-[15.5px] leading-[1.72] text-[#4E5563] sm:text-[17px]">
                {cs.subtitle}
              </p>
            </motion.div>

            {/* Metadata Cards Grid */}
            <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <Layers className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.equipmentLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.equipmentValue}
                </p>
              </div>

              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <ClipboardCheck className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.roleLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.roleValue}
                </p>
              </div>

              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <Compass className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.approachLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.approachValue}
                </p>
              </div>
            </div>

            {/* Executive Summary + Visual Banner */}
            <div className="mt-8 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_10px_30px_-16px_rgba(24,29,36,0.10)] lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                  {cs.executiveSummaryLabel}
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.78] text-[#181D24]">
                  {cs.executiveSummary}
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#181D24]/[0.08] lg:col-span-5">
                <Image
                  src="/images/thumb-lifecycle.png"
                  alt={siteCopy.projectVisuals.lifecycle.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>

            <KeyOutcomesStrip
              label={cs.keyOutcomes.label}
              items={cs.keyOutcomes.items}
            />
          </div>
        </section>

        {/* SECTION 2: ALUR SIKLUS HIDUP KUALIFIKASI (Stepper 5 Tahap) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.lifecycle.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.lifecycle.title}
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4E5563]">
                {cs.lifecycle.description}
              </p>
            </div>

            {/* 5-Stage Horizontal Stepper on Desktop / Vertical Stack on Mobile */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
              {cs.lifecycle.stages.map((stage, index) => (
                <motion.article
                  key={stage.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex flex-col rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#181D24] font-mono text-xs font-semibold text-white">
                      {stage.number}
                    </span>
                    <span className="rounded-md bg-[#E9ECFA] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#4F56B8]">
                      {stage.shortCode}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[15px] leading-snug font-semibold text-[#181D24]">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                    {stage.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: SOROTAN KASUS NYATA (Highlight Card dengan Latar Kontras Halus) */}
        <section className="border-b border-[#181D24]/[0.07] bg-white py-16 sm:py-20">
          <div className="editorial-container">
            <div className="overflow-hidden rounded-3xl border border-[#4F56B8]/20 bg-[#F4F2EC] p-6 shadow-[0_12px_34px_-18px_rgba(24,29,36,0.12)] sm:p-9 lg:p-11">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181D24]/[0.09] pb-5">
                <div>
                  <p className="eyebrow-label">{cs.fieldCase.eyebrow}</p>
                  <h2 className="font-editorial mt-2 text-[1.7rem] leading-[1.16] font-semibold tracking-[-0.015em] text-[#181D24] sm:text-[2.2rem]">
                    {cs.fieldCase.title}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B45309]/30 bg-[#FFFBEB] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#B45309]">
                  <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.9} />
                  <span>{cs.fieldCase.badge}</span>
                </span>
              </div>

              {/* Equipment Context Strip */}
              <div className="mt-6 rounded-xl border border-[#181D24]/[0.08] bg-white px-5 py-3.5">
                <p className="text-[13.5px] text-[#4E5563]">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                    {cs.fieldCase.contextLabel}:{" "}
                  </span>
                  <span className="font-medium text-[#181D24]">
                    {cs.fieldCase.contextValue}
                  </span>
                </p>
              </div>

              {/* 2-Column Findings + Resolution & Key Takeaways */}
              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Findings & Resolution */}
                <div className="space-y-6 lg:col-span-7">
                  <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B45309]">
                      {cs.fieldCase.challengeLabel}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#4E5563]">
                      {cs.fieldCase.challengeIntro}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {cs.fieldCase.findings.map((finding) => (
                        <li
                          key={finding.label}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#4E5563]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]"
                          />
                          <span>
                            <strong className="font-semibold text-[#181D24]">
                              {finding.label}:{" "}
                            </strong>
                            {finding.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                      {cs.fieldCase.resolutionLabel}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#4E5563]">
                      {cs.fieldCase.resolutionText}
                    </p>
                  </div>
                </div>

                {/* Right: Key Takeaways Highlight Box */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#181D24]/15 bg-[#181D24] p-6 text-white sm:p-7 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#C5C9EE]">
                      <Lightbulb className="h-4 w-4" strokeWidth={1.85} />
                      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                        {cs.fieldCase.takeawayLabel}
                      </h3>
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.68] text-white/85">
                      {cs.fieldCase.takeawayIntro}
                    </p>

                    <ol className="mt-5 space-y-4">
                      {cs.fieldCase.takeaways.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[13.5px] leading-[1.65] text-white/90"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/12 font-mono text-[11px] font-semibold text-[#C5C9EE]">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CAKUPAN TEKNIS & PENDEKATAN KERJA (Layout 2 Kolom) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.scope.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.scope.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Left Column: Equipment Categories */}
              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-8">
                <div className="flex items-center gap-2.5 border-b border-[#181D24]/[0.08] pb-4 text-[#4F56B8]">
                  <Wrench className="h-4 w-4" strokeWidth={1.85} />
                  <h3 className="font-editorial text-xl font-semibold text-[#181D24]">
                    {cs.scope.leftTitle}
                  </h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {cs.scope.leftItems.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.68] text-[#4E5563]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#4F56B8]"
                        strokeWidth={1.8}
                      />
                      <span>
                        <strong className="font-semibold text-[#181D24]">
                          {item.label}:{" "}
                        </strong>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Core Technical Contributions */}
              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-8">
                <div className="flex items-center gap-2.5 border-b border-[#181D24]/[0.08] pb-4 text-[#4F56B8]">
                  <Cpu className="h-4 w-4" strokeWidth={1.85} />
                  <h3 className="font-editorial text-xl font-semibold text-[#181D24]">
                    {cs.scope.rightTitle}
                  </h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {cs.scope.rightItems.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.68] text-[#4E5563]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#4F56B8]"
                        strokeWidth={1.8}
                      />
                      <span>
                        <strong className="font-semibold text-[#181D24]">
                          {item.label}:{" "}
                        </strong>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: VISUALISASI SIKLUS & DAMPAK PERUBAHAN (2 SVG Diagrams) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.visuals.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.visuals.title}
              </h2>
            </div>

            <div className="mt-12 space-y-10 sm:space-y-12">
              {cs.visuals.items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 items-start gap-7 rounded-3xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.08)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-[#E9ECFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#4F56B8]">
                        {item.code}
                      </span>
                      <span className="h-px flex-1 bg-[#181D24]/[0.08]" />
                    </div>
                    <h3 className="font-editorial mt-4 text-[1.45rem] leading-snug font-semibold text-[#181D24] sm:text-[1.7rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3.5 text-[14.5px] leading-[1.72] text-[#4E5563]">
                      {item.description}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    {item.id === "vmodel" && (
                      <QualificationTimelineDiagram lang={lang} />
                    )}
                    {item.id === "impact-curve" && (
                      <ChangeImpactCurveDiagram lang={lang} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FOOTER NAVIGASI (Connected directly to existing case studies) */}
        <section className="bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#181D24]/[0.08] bg-white p-7 shadow-[0_12px_32px_-16px_rgba(24,29,36,0.10)] sm:p-10 lg:flex-row lg:items-center">
              <div>
                <p className="eyebrow-label">{cs.nextNav.eyebrow}</p>
                <p className="font-editorial mt-2 text-2xl font-semibold text-[#181D24] sm:text-[1.75rem]">
                  {lang === "en"
                    ? "Continue to Next Case Study"
                    : "Lanjut ke Studi Kasus Berikutnya"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/proyek/computerized-system-validation"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C]"
                >
                  <span>
                    {lang === "en"
                      ? "Next Case Study"
                      : "Studi Kasus Berikutnya"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/proyek/kualifikasi-hvac-cleanroom"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#181D24]/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{cs.nextNav.prevStudyButton}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
