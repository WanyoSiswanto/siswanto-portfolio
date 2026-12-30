"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  Globe,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { STERILIZATION_CASE_STUDY } from "@/data/case-studies/sterilization";
import {
  AutoclaveDiagram,
  DepyrogenationTunnelDiagram,
  DryHeatOvenDiagram,
} from "@/components/case-studies/SterilizationDiagrams";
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

export default function SterilizationCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const siteCopy = PORTFOLIO_COPY[lang];
  const cs = STERILIZATION_CASE_STUDY[lang];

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
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.regulatoryLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.regulatoryValue}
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
                  src="/images/thumb-sterilization.png"
                  alt={siteCopy.projectVisuals.sterilization.alt}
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

        {/* SECTION 2: METODOLOGI KUALIFIKASI KINERJA (PQ) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.methodology.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.methodology.title}
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4E5563]">
                {cs.methodology.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {cs.methodology.steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-[#181D24]/[0.07] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E9ECFA] font-mono text-xs font-semibold text-[#4F56B8]">
                      {step.number}
                    </span>
                    <div className="h-px flex-1 bg-[#181D24]/[0.08]" />
                  </div>
                  <h3 className="mt-4 text-[16.5px] leading-snug font-semibold text-[#181D24]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#4E5563]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: MATRIKS PERBANDINGAN PERALATAN */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.matrix.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.matrix.title}
              </h2>
            </div>

            <div className="mt-9 overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_4px_20px_-10px_rgba(24,29,36,0.08)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#181D24]/10 bg-[#181D24] text-white">
                      <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em]">
                        {cs.matrix.headers.parameter}
                      </th>
                      <th className="px-5 py-4 text-xs font-semibold tracking-[0.02em]">
                        {cs.matrix.headers.autoclave}
                      </th>
                      <th className="px-5 py-4 text-xs font-semibold tracking-[0.02em]">
                        {cs.matrix.headers.oven}
                      </th>
                      <th className="px-5 py-4 text-xs font-semibold tracking-[0.02em]">
                        {cs.matrix.headers.tunnel}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#181D24]/[0.08] text-[13.5px] leading-[1.6] text-[#4E5563]">
                    {cs.matrix.rows.map((row, rowIndex) => (
                      <tr
                        key={row.parameter}
                        className={
                          rowIndex % 2 === 1 ? "bg-[#F8F7F4]/70" : "bg-white"
                        }
                      >
                        <th
                          scope="row"
                          className="w-[22%] px-5 py-4 align-top font-semibold text-[#181D24]"
                        >
                          {row.parameter}
                        </th>
                        <td className="w-[26%] px-5 py-4 align-top">
                          <div className="space-y-1">
                            {row.autoclave.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </td>
                        <td className="w-[26%] px-5 py-4 align-top">
                          <div className="space-y-1">
                            {row.oven.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </td>
                        <td className="w-[26%] px-5 py-4 align-top">
                          <div className="space-y-1">
                            {row.tunnel.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BEDAH MENDALAM PER PERALATAN (2 Kolom: Kiri Teks, Kanan Ilustrasi) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.deepDive.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.deepDive.title}
              </h2>
            </div>

            <div className="mt-12 space-y-12 sm:space-y-16">
              {cs.deepDive.items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 items-start gap-7 rounded-3xl border border-[#181D24]/[0.08] bg-white p-4 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.08)] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
                >
                  {/* Left Column: Technical Narrative */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-[#E9ECFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#4F56B8]">
                        {item.code}
                      </span>
                      <span className="h-px flex-1 bg-[#181D24]/[0.08]" />
                    </div>

                    <h3 className="font-editorial mt-4 text-[1.5rem] leading-snug font-semibold text-[#181D24] sm:text-[1.75rem]">
                      {item.title}
                    </h3>

                    <div className="mt-4 rounded-xl border-l-[3px] border-[#666ED4] bg-[#F5F3EF] p-4">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                        {item.contextLabel}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.68] text-[#181D24]">
                        {item.context}
                      </p>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4E5563]">
                        {item.strategyLabel}
                      </h4>
                      <ul className="mt-3.5 space-y-3">
                        {item.points.map((point) => (
                          <li
                            key={point.label}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#4E5563]"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-[#4F56B8]"
                              strokeWidth={1.8}
                            />
                            <span>
                              <strong className="font-semibold text-[#181D24]">
                                {point.label}:{" "}
                              </strong>
                              {point.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Precision SVG Engineering Diagram */}
                  <div className="lg:col-span-7 lg:sticky lg:top-24">
                    {item.id === "autoclave" && <AutoclaveDiagram lang={lang} />}
                    {item.id === "oven" && <DryHeatOvenDiagram lang={lang} />}
                    {item.id === "tunnel" && (
                      <DepyrogenationTunnelDiagram lang={lang} />
                    )}
                    <p className="mt-3 text-center text-xs leading-relaxed text-[#4E5563]">
                      {item.diagramCaption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: HASIL & DAMPAK */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.impact.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.impact.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {cs.impact.items.map((point, index) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#4F56B8]">
                    0{index + 1}
                  </span>
                  <h3 className="font-editorial mt-3 text-xl font-semibold text-[#181D24]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#4E5563]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FOOTER NAVIGASI */}
        <section className="bg-[#F8F7F4] py-16 sm:py-20">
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
                  href="/proyek/kualifikasi-hvac-cleanroom"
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
                  href="/#proyek"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#181D24]/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{cs.nextNav.backAllProjects}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
