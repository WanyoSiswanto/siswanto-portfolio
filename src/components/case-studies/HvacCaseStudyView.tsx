"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileDown,
  Gauge,
  Globe,
  Layers,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { HVAC_CASE_STUDY } from "@/data/case-studies/hvac";
import {
  HepaIntegrityDiagram,
  ParticleGridSmokeDiagram,
  PressureCascadeDiagram,
} from "@/components/case-studies/HvacDiagrams";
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

export default function HvacCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const siteCopy = PORTFOLIO_COPY[lang];
  const cs = HVAC_CASE_STUDY[lang];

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
                    {cs.metadata.scopeLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.scopeValue}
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
                    {cs.metadata.standardsLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.standardsValue}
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
                  src="/images/thumb-hvac.png"
                  alt={siteCopy.projectVisuals.hvac.alt}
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

        {/* SECTION 2: PARAMETER KRITIS PENGUJIAN (2x3 Grid + Supporting ACH & Recovery Card) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.parameters.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.parameters.title}
              </h2>
            </div>

            {/* 2x3 Grid of 6 Core Parameters */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cs.parameters.items.map((param, index) => (
                <motion.article
                  key={param.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col rounded-2xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] font-mono text-xs font-semibold text-[#4F56B8]">
                      {param.number}
                    </span>
                    <div className="h-px flex-1 bg-[#181D24]/[0.08]" />
                  </div>

                  <h3 className="mt-4 text-[16px] leading-snug font-semibold text-[#181D24]">
                    {param.title}
                  </h3>

                  <dl className="mt-4 space-y-2.5 text-[13.5px] leading-[1.65] text-[#4E5563]">
                    {param.details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="inline font-semibold text-[#181D24]">
                          {detail.label}:{" "}
                        </dt>
                        <dd className="inline">{detail.text}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.article>
              ))}
            </div>

            {/* Supporting Sub-Card: ACH Calculation & Recovery Time Test */}
            <div className="mt-6 rounded-2xl border border-[#181D24]/[0.09] bg-white p-6 shadow-[0_4px_18px_-10px_rgba(24,29,36,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] pb-4">
                <h3 className="font-editorial text-xl font-semibold text-[#181D24]">
                  {cs.parameters.supportingTitle}
                </h3>
                <span className="rounded-full bg-[#E9ECFA] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                  {cs.parameters.supportingBadge}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* ACH Block */}
                <div className="rounded-xl border border-[#181D24]/[0.08] bg-[#F8F7F4] p-5 lg:col-span-7">
                  <div className="flex items-center gap-2 text-[#4F56B8]">
                    <Gauge className="h-4 w-4" strokeWidth={1.85} />
                    <h4 className="text-[14.5px] font-semibold text-[#181D24]">
                      {cs.parameters.achTitle}
                    </h4>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4E5563]">
                    {cs.parameters.achDescription}
                  </p>
                  <div className="mt-4 rounded-lg border border-[#4F56B8]/25 bg-white px-4 py-3">
                    <p className="font-mono text-sm font-semibold text-[#181D24]">
                      {cs.parameters.achFormula}
                    </p>
                    <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-[#5B6270]">
                      {cs.parameters.achVariables}
                    </p>
                  </div>
                </div>

                {/* Recovery Time Block */}
                <div className="flex flex-col justify-between rounded-xl border border-[#181D24]/[0.08] bg-[#F8F7F4] p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#4F56B8]">
                      <Timer className="h-4 w-4" strokeWidth={1.85} />
                      <h4 className="text-[14.5px] font-semibold text-[#181D24]">
                        {cs.parameters.recoveryTitle}
                      </h4>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4E5563]">
                      {cs.parameters.recoveryDescription}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg bg-[#181D24] px-3.5 py-2 font-mono text-xs font-semibold text-white">
                    <span>10x Challenge</span>
                    <span aria-hidden="true" className="text-[#C5C9EE]">
                      -&gt;
                    </span>
                    <span className="text-[#C5C9EE]">&lt; 15-20 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MATRIKS KRITERIA KEBERSIHAN (Tabel A & Tabel B) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.matrix.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.matrix.title}
              </h2>
            </div>

            {/* Table A: Non-Viable Particles */}
            <div className="mt-10">
              <h3 className="text-[15.5px] font-semibold text-[#181D24]">
                {cs.matrix.tableATitle}
              </h3>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_4px_20px_-10px_rgba(24,29,36,0.08)]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#181D24]/10 bg-[#181D24] text-white">
                        <th className="px-4 py-3.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]">
                          {cs.matrix.tableAHeaders.grade}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.isoAtRest}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.isoInOp}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.atRest05}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.atRest50}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.inOp05}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableAHeaders.inOp50}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#181D24]/[0.08] text-[13px] text-[#4E5563]">
                      {cs.matrix.tableARows.map((row, idx) => (
                        <tr
                          key={row.grade}
                          className={
                            idx % 2 === 1 ? "bg-[#F8F7F4]/70" : "bg-white"
                          }
                        >
                          <th
                            scope="row"
                            className="px-4 py-3.5 font-semibold text-[#181D24]"
                          >
                            {row.grade}
                          </th>
                          <td className="px-4 py-3.5 text-center font-mono text-xs">
                            {row.isoAtRest}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs">
                            {row.isoInOp}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.atRest05}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.atRest50}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.inOp05}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.inOp50}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#5B6270]">
                {cs.matrix.tableANote}
              </p>
            </div>

            {/* Table B: Microbial Contamination Limits */}
            <div className="mt-10">
              <h3 className="text-[15.5px] font-semibold text-[#181D24]">
                {cs.matrix.tableBTitle}
              </h3>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_4px_20px_-10px_rgba(24,29,36,0.08)]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#181D24]/10 bg-[#181D24] text-white">
                        <th className="px-4 py-3.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]">
                          {cs.matrix.tableBHeaders.grade}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableBHeaders.airSample}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableBHeaders.settlePlate}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableBHeaders.contactPlate}
                        </th>
                        <th className="px-4 py-3.5 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                          {cs.matrix.tableBHeaders.glovePrint}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#181D24]/[0.08] text-[13px] text-[#4E5563]">
                      {cs.matrix.tableBRows.map((row, idx) => (
                        <tr
                          key={row.grade}
                          className={
                            idx % 2 === 1 ? "bg-[#F8F7F4]/70" : "bg-white"
                          }
                        >
                          <th
                            scope="row"
                            className="px-4 py-3.5 font-semibold text-[#181D24]"
                          >
                            {row.grade}
                          </th>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.airSample}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.settlePlate}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.contactPlate}
                          </td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs text-[#181D24]">
                            {row.glovePrint}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#5B6270]">
                {cs.matrix.tableBNote}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: 3 VISUAL DIAGRAM TEKNIS */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.diagrams.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.diagrams.title}
              </h2>
            </div>

            <div className="mt-12 space-y-10 sm:space-y-12">
              {cs.diagrams.items.map((item) => (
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
                    {item.id === "cascade" && (
                      <PressureCascadeDiagram lang={lang} />
                    )}
                    {item.id === "hepa" && <HepaIntegrityDiagram lang={lang} />}
                    {item.id === "grid-smoke" && (
                      <ParticleGridSmokeDiagram lang={lang} />
                    )}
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

        {/* SECTION 6: FOOTER NAVIGASI (Connected directly to existing case studies) */}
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
                  href="/proyek/siklus-kualifikasi-peralatan"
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
                  href="/proyek/validasi-sterilisasi-depirogenasi"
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
