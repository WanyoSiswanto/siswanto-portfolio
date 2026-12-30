"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileDown,
  Globe,
  Info,
  KeyRound,
  Layers,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";
import { CQ_ENTERPRISE_STUDY } from "@/data/case-studies/cq-enterprise";
import { CqArchitectureDiagram } from "@/components/case-studies/CqEnterpriseDiagrams";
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

export default function CqEnterpriseCaseStudyView() {
  const { lang, setLang } = useLanguage();
  const siteCopy = PORTFOLIO_COPY[lang];
  const cs = CQ_ENTERPRISE_STUDY[lang];
  const [copiedField, setCopiedField] = useState<"username" | "password" | null>(
    null
  );

  const handleCopy = async (value: string, field: "username" | "password") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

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

              {/* Primary Live Demo CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-[0_6px_18px_-8px_rgba(24,29,36,0.35)] transition-colors hover:bg-[#2A313C]"
                >
                  <span>{cs.liveCta}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
                </a>
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#181D24]/12 bg-white/80 px-3.5 py-2.5 font-mono text-xs text-[#4E5563]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#22A06B]"
                  />
                  <span>cq-enterprise.vercel.app</span>
                </span>
              </div>
            </motion.div>

            {/* Metadata Cards Grid */}
            <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)]">
                <div className="flex items-center gap-2 text-[#4F56B8]">
                  <Layers className="h-4 w-4" strokeWidth={1.8} />
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                    {cs.metadata.statusLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.statusValue}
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
                    {cs.metadata.principlesLabel}
                  </p>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#181D24]">
                  {cs.metadata.principlesValue}
                </p>
              </div>
            </div>

            {/* Executive Summary + Guest Account Access Box */}
            <div className="mt-8 grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-[#181D24]/[0.08] bg-white p-6 shadow-[0_10px_30px_-16px_rgba(24,29,36,0.10)] lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                  {cs.executiveSummaryLabel}
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.78] text-[#181D24]">
                  {cs.executiveSummary}
                </p>
              </div>

              {/* Guest Credentials Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#181D24]/10 bg-[#F8F7F4] p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-[#4F56B8]">
                    <KeyRound className="h-4 w-4" strokeWidth={1.85} />
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#181D24]">
                      {cs.guestBox.title}
                    </p>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.58] text-[#4E5563]">
                    {cs.guestBox.note}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg border border-[#181D24]/[0.08] bg-white px-3.5 py-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#747B8A]">
                        {cs.guestBox.usernameLabel}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[#181D24]">
                        {cs.guestBox.username}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(cs.guestBox.username, "username")
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#181D24]/10 bg-[#F5F3EF] px-2.5 py-1 text-[11px] font-medium text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
                    >
                      {copiedField === "username" ? (
                        <>
                          <Check className="h-3 w-3 text-[#22A06B]" />
                          <span>{cs.guestBox.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{cs.guestBox.copy}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-[#181D24]/[0.08] bg-white px-3.5 py-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#747B8A]">
                        {cs.guestBox.passwordLabel}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[#181D24]">
                        {cs.guestBox.password}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(cs.guestBox.password, "password")
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#181D24]/10 bg-[#F5F3EF] px-2.5 py-1 text-[11px] font-medium text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
                    >
                      {copiedField === "password" ? (
                        <>
                          <Check className="h-3 w-3 text-[#22A06B]" />
                          <span>{cs.guestBox.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{cs.guestBox.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <KeyOutcomesStrip
              label={cs.keyOutcomes.label}
              items={cs.keyOutcomes.items}
            />
          </div>
        </section>

        {/* SECTION 2: MASALAH YANG DISELESAIKAN (Sebelum vs. Sesudah) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.comparison.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.comparison.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Before Card */}
              <div className="rounded-2xl border border-[#181D24]/[0.09] bg-white p-6 shadow-[0_2px_12px_-6px_rgba(24,29,36,0.05)] sm:p-8">
                <span className="inline-block rounded-full bg-[#FEF2F2] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#B91C1C]">
                  {cs.comparison.beforeBadge}
                </span>
                <h3 className="font-editorial mt-4 text-xl font-semibold text-[#181D24] sm:text-2xl">
                  {cs.comparison.beforeTitle}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-[#4E5563]">
                  {cs.comparison.beforeText}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#181D24]/[0.07] pt-4">
                  {cs.comparison.beforePoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-[#4E5563]"
                    >
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]"
                        strokeWidth={1.75}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After Card */}
              <div className="rounded-2xl border border-[#4F56B8]/25 bg-[#F8F9FF] p-6 shadow-[0_4px_18px_-10px_rgba(79,86,184,0.16)] sm:p-8">
                <span className="inline-block rounded-full bg-[#E9ECFA] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F56B8]">
                  {cs.comparison.afterBadge}
                </span>
                <h3 className="font-editorial mt-4 text-xl font-semibold text-[#181D24] sm:text-2xl">
                  {cs.comparison.afterTitle}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-[#4E5563]">
                  {cs.comparison.afterText}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#4F56B8]/15 pt-4">
                  {cs.comparison.afterPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-[#181D24]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                        strokeWidth={1.85}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: FITUR UTAMA (Grid Kartu 2x3) */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F5F3EF] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.features.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.features.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cs.features.items.map((feature, index) => (
                <motion.article
                  key={feature.number}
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
                      {feature.number}
                    </span>
                    <div className="h-px flex-1 bg-[#181D24]/[0.08]" />
                  </div>
                  <h3 className="mt-4 text-[16px] leading-snug font-semibold text-[#181D24]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#4E5563]">
                    {feature.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: TRANSPARANSI STATUS & PENDEKATAN PENGEMBANGAN (Callout Box) */}
        <section className="border-b border-[#181D24]/[0.07] bg-white py-14 sm:py-16">
          <div className="editorial-container">
            <div className="rounded-3xl border-l-4 border-[#666ED4] bg-[#F5F3EF] p-6 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.08)] sm:p-9">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                  <Info className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
                    {cs.transparency.eyebrow}
                  </p>
                  <h2 className="font-editorial mt-1.5 text-xl font-semibold text-[#181D24] sm:text-2xl">
                    {cs.transparency.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-[#181D24]">
                    {cs.transparency.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: GALERI SCREENSHOT APLIKASI & DIAGRAM ALUR */}
        <section className="border-b border-[#181D24]/[0.07] bg-[#F8F7F4] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="max-w-3xl">
              <p className="eyebrow-label">{cs.gallery.eyebrow}</p>
              <h2 className="font-editorial mt-2.5 text-[1.75rem] leading-[1.15] font-medium tracking-[-0.016em] text-[#181D24] sm:text-[2.3rem]">
                {cs.gallery.title}
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4E5563]">
                {cs.gallery.subtitle}
              </p>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="mt-10 grid grid-cols-1 items-start gap-7 rounded-3xl border border-[#181D24]/[0.08] bg-white p-5 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.08)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
              <div className="lg:col-span-5">
                <span className="rounded-md bg-[#E9ECFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#4F56B8]">
                  SYSTEM FLOW
                </span>
                <h3 className="font-editorial mt-4 text-[1.45rem] leading-snug font-semibold text-[#181D24] sm:text-[1.7rem]">
                  {cs.gallery.flowTitle}
                </h3>
                <p className="mt-3.5 text-[14.5px] leading-[1.72] text-[#4E5563]">
                  {cs.gallery.flowDescription}
                </p>
              </div>
              <div className="lg:col-span-7">
                <CqArchitectureDiagram lang={lang} />
              </div>
            </div>

            {/* 3 Wide Browser Mockup Screenshot Containers */}
            <div className="mt-10 space-y-8 sm:space-y-10">
              {cs.gallery.screens.map((screen) => (
                <figure
                  key={screen.id}
                  className="overflow-hidden rounded-3xl border border-[#181D24]/10 bg-white shadow-[0_12px_34px_-18px_rgba(24,29,36,0.12)]"
                >
                  {/* Browser Mockup Top Chrome */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]"
                      />
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]"
                      />
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]"
                      />
                      <span className="ml-2 rounded-md border border-[#181D24]/[0.08] bg-white px-2.5 py-0.5 font-mono text-[10.5px] text-[#5B6270]">
                        {screen.urlBar}
                      </span>
                    </div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                      {screen.code}
                    </span>
                  </div>

                  {/* Screenshot Viewport */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F3EF]">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1120px"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Caption */}
                  <figcaption className="border-t border-[#181D24]/[0.07] bg-white px-5 py-4 sm:px-7 sm:py-5">
                    <p className="font-editorial text-lg font-semibold text-[#181D24]">
                      {screen.title}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-[1.65] text-[#4E5563]">
                      {screen.caption}
                    </p>
                  </figcaption>
                </figure>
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
                  {cs.nextNav.ctaLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C]"
                >
                  <span>{cs.nextNav.openAppButton}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
                <Link
                  href="/#proyek"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#181D24]/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{cs.nextNav.backAllStudies}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
