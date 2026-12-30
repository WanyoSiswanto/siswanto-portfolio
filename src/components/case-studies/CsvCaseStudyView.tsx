"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  FileDown,
  Globe,
  Info,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { CSV_CASE_STUDY } from "@/data/case-studies/csv";
import {
  RiskProportionalityDiagram,
  SameToolScopeDiagram,
} from "@/components/case-studies/CsvDiagrams";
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

export default function CsvCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const siteCopy = PORTFOLIO_COPY[lang];
  const cs = CSV_CASE_STUDY[lang];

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
                  <Cpu className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.experienceLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.experienceValue}
                </p>
              </div>

              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.referencesLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.referencesValue}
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
                  src="/images/thumb-csv.png"
                  alt={siteCopy.projectVisuals.linkedin.alt}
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

        {/* SECTION 2: PENGALAMAN PRAKTIS DI LAPANGAN (Grid 3 Kartu) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.fieldExperience.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.fieldExperience.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {cs.fieldExperience.items.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] font-mono text-xs font-semibold text-[#4F56B8]">
                        {item.number}
                      </span>
                      <div className="h-px flex-1 bg-[#181D24]/[0.08]" />
                    </div>

                    <h3 className="font-editorial mt-4 text-xl leading-snug font-semibold text-[#181D24]">
                      {item.title}
                    </h3>

                    <dl className="mt-4 space-y-3 text-[13.5px] leading-[1.68] text-[#4E5563]">
                      <div>
                        <dt className="inline font-semibold text-[#181D24]">
                          {item.scopeLabel}:{" "}
                        </dt>
                        <dd className="inline">{item.scope}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#181D24]">
                          {item.focusLabel}:{" "}
                        </dt>
                        <dd className="inline">{item.focus}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 border-t border-[#181D24]/[0.07] pt-4">
                    <span className="inline-block rounded-full bg-[#F5F3EF] px-3 py-1 font-mono text-[10.5px] font-medium text-[#4E5563]">
                      {item.tag}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: KERANGKA REFERENSI & KATEGORI PERANGKAT LUNAK */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.framework.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.framework.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#4E5563]">
                {cs.framework.intro}
              </p>
            </div>

            <div className="mt-9 rounded-3xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.08)] sm:p-8">
              <div className="flex items-center gap-2 text-[#4F56B8]">
                <BookOpen className="h-4 w-4" strokeWidth={1.85} />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                  {cs.framework.categoriesTitle}
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cs.framework.categories.map((cat) => (
                  <div
                    key={cat.code}
                    className="rounded-xl border border-[#181D24]/[0.08] bg-[#F8F7F4] p-4"
                  >
                    <span className="inline-block rounded-md bg-[#E9ECFA] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#4F56B8]">
                      {cat.code}
                    </span>
                    <p className="mt-2.5 text-[14px] font-semibold text-[#181D24]">
                      {cat.name}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4E5563]">
                      {cat.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border-l-[3px] border-[#666ED4] bg-[#F5F3EF] p-4">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4F56B8]"
                  strokeWidth={1.85}
                />
                <p className="text-[13.5px] leading-[1.68] text-[#181D24]">
                  {cs.framework.criticalNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BERPIKIR KRITIS: MENCEGAH OVER-VALIDATION (Highlight Section) */}
        <section className="border-b border-[#181D24]/[0.07] bg-white py-16 sm:py-20">
          <div className="editorial-container">
            <div className="overflow-hidden rounded-3xl border border-[#4F56B8]/20 bg-[#F4F2EC] p-6 shadow-[0_12px_34px_-18px_rgba(24,29,36,0.12)] sm:p-9 lg:p-11">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#181D24]/[0.09] pb-5">
                <div className="max-w-2xl">
                  <p className="eyebrow-label">{cs.criticalThinking.eyebrow}</p>
                  <h2 className="font-editorial mt-2 text-[1.7rem] leading-[1.16] font-semibold tracking-[-0.015em] text-[#181D24] sm:text-[2.2rem]">
                    {cs.criticalThinking.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4E5563]">
                    {cs.criticalThinking.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4F56B8]/30 bg-white px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                  <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.9} />
                  <span>{cs.criticalThinking.badge}</span>
                </span>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {cs.criticalThinking.cases.map((item) => (
                  <article
                    key={item.number}
                    className="flex flex-col justify-between rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 sm:p-7"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#4F56B8]">
                        {lang === "en"
                          ? `CASE ${item.number}`
                          : `STUDI KASUS ${item.number}`}
                      </span>
                      <h3 className="font-editorial mt-2 text-xl font-semibold text-[#181D24]">
                        {item.title}
                      </h3>

                      <ul className="mt-4 space-y-3.5">
                        {item.points.map((pt) => (
                          <li
                            key={pt.label}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.68] text-[#4E5563]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F56B8]"
                            />
                            <span>
                              <strong className="font-semibold text-[#181D24]">
                                {pt.label}:{" "}
                              </strong>
                              {pt.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-xl bg-[#181D24] px-4 py-3.5 text-white">
                      <p className="text-[13px] leading-[1.6]">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C5C9EE]">
                          {item.takeawayLabel}:{" "}
                        </span>
                        {item.takeaway}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: VISUALISASI KONSEP & RISIKO (2 SVG Diagrams) */}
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
                    {item.id === "same-tool" && (
                      <SameToolScopeDiagram lang={lang} />
                    )}
                    {item.id === "risk-proportionality" && (
                      <RiskProportionalityDiagram lang={lang} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FOOTER NAVIGASI */}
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
                  href="/proyek/cq-enterprise"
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
                  href="/proyek/siklus-kualifikasi-peralatan"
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
