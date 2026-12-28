"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  Cpu,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { HERO_STATS, PROFILE, type HeroStat } from "@/data/portfolio";

const STAT_ICONS: Record<HeroStat["icon"], typeof Award> = {
  Award,
  Building2,
  ShieldCheck,
  Cpu,
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden hero-navy-bg text-white pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Low-opacity Pharmaceutical Engineering & GMP Technical Schematic Silhouette */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] w-[1100px] sm:w-[1380px] h-auto opacity-[0.075]"
          viewBox="0 0 1200 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Precision Concentric Cleanroom & Calibration Rings */}
          <circle cx="600" cy="370" r="215" stroke="#C89B4B" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="600" cy="370" r="295" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="600" cy="370" r="385" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="3 9" />

          {/* Axial Technical Datum Lines */}
          <line x1="80" y1="370" x2="1120" y2="370" stroke="#94A3B8" strokeWidth="0.8" />
          <line x1="600" y1="40" x2="600" y2="690" stroke="#94A3B8" strokeWidth="0.8" />

          {/* Left P&ID / HVAC Flow Schematic */}
          <rect x="92" y="160" width="165" height="90" rx="6" stroke="#C89B4B" strokeWidth="1" />
          <path d="M92 205 H60 M257 205 H335 V310" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="335" cy="310" r="14" stroke="#C89B4B" strokeWidth="1" />
          <path d="M115 225 L145 190 L175 215 L215 178 L238 192" stroke="#C89B4B" strokeWidth="1.2" />

          {/* Right Thermal Penetration / F0 Curve Schematic */}
          <rect x="935" y="145" width="175" height="105" rx="6" stroke="#94A3B8" strokeWidth="1" />
          <path
            d="M955 232 C985 232, 998 168, 1028 168 C1058 168, 1068 228, 1092 228"
            stroke="#C89B4B"
            strokeWidth="1.4"
          />
          <line x1="952" y1="185" x2="1095" y2="185" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="4 4" />
          <path d="M935 198 H865 V310" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="865" cy="310" r="14" stroke="#C89B4B" strokeWidth="1" />

          {/* Technical Corner Registration Marks */}
          <path d="M64 84 V64 H84 M1136 84 V64 H1116 M64 636 V656 H84 M1136 636 V656 H1116" stroke="#C89B4B" strokeWidth="1.2" />
        </svg>

        {/* Subtle warm studio rim light behind centered portrait */}
        <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] rounded-full bg-[#C89B4B]/[0.11] blur-[110px]" />
      </div>

      {/* Main Executive Hero Stage */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-6">
          {/* LEFT COLUMN: Badge & Two-Tone Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 z-20 lg:pb-16 xl:pb-20 text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B4B]/45 bg-[#C89B4B]/12 px-3.5 py-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6C17A]">
                {PROFILE.heroBadge}
              </span>
            </div>

            <h1 className="mt-5 text-[2.35rem] sm:text-[3rem] lg:text-[3.1rem] xl:text-[3.55rem] font-extrabold tracking-[-0.035em] leading-[1.05]">
              <span className="block text-white">Your Validation</span>
              <span className="block text-[#C89B4B] mt-1">&amp; Quality Partner</span>
            </h1>

            <p className="mt-5 text-sm sm:text-[15px] leading-[1.7] text-slate-300 max-w-md">
              Mengawal kepatuhan GMP, kualifikasi peralatan &amp; sterilisasi
              farmasi, serta transformasi data validasi dengan ketelitian
              rekayasa.
            </p>

            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#C89B4B] shrink-0" strokeWidth={1.9} />
              <span>
                {PROFILE.locationShort} · {PROFILE.locationNote}
              </span>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Large Transparent Portrait with Bottom Vignette Fade */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative flex justify-center items-end z-10 -mx-2 sm:mx-0"
          >
            <div className="relative flex justify-center w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none">
              {/* Subtle vertical frame lines framing the executive portrait */}
              <div
                className="pointer-events-none absolute inset-x-8 bottom-10 top-8 rounded-t-full border-t border-x border-[#C89B4B]/18"
                aria-hidden="true"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.heroImage}
                alt="Siswanto — Validation & Qualification Specialist"
                width={864}
                height={1152}
                className="relative z-10 h-[360px] sm:h-[450px] lg:h-[520px] xl:h-[575px] w-auto object-contain object-bottom select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
              />
              {/* Bottom Vignette / Fade into Deep Executive Navy */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 sm:h-36 bg-gradient-to-t from-[#0F1B29] via-[#0F1B29]/80 to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Glassmorphism Executive Card & Gold CTA */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 z-20 lg:pb-16 xl:pb-20 flex lg:justify-end"
          >
            <div className="w-full lg:max-w-[340px] rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C89B4B]">
                  EXECUTIVE PROFILE
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  ID · PHARMACEUTICAL
                </span>
              </div>

              <p className="text-base sm:text-[17px] font-bold leading-snug text-white">
                12+ Tahun Industri Farmasi &middot; S1 Teknik Informatika
              </p>

              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-300">
                Berpengalaman di PT Holi Pharma, PT Meprofarm, dan PT Rohto
                Laboratories Indonesia. Menguasai IQ/OQ/PQ, Sterilization
                Validation, HVAC, CSV, serta Excel, SQL, Python &amp; Power BI.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {["IQ/OQ/PQ", "Media Fill", "CSV", "Power BI"].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-md border border-white/12 bg-[#0F1B29]/70 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <a
                  href="#contact"
                  id="hero-cta-contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C89B4B] px-6 py-3 text-sm font-bold text-[#0F1B29] transition-all duration-200 hover:bg-[#D8AD5E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Hubungi Saya</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <a
                  href="#works"
                  id="hero-cta-works"
                  className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#C89B4B]/60 hover:text-white"
                >
                  Lihat Karya &amp; Pengalaman
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM STAT BAR (Inside #0F1B29 Dark Executive Block) */}
      <div className="relative z-30 border-t border-white/12 bg-[#0B1420]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-white/10">
            {HERO_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[stat.icon];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.25 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-2.5 sm:gap-3.5 py-5 sm:py-7 px-2.5 sm:px-6 first:sm:pl-0 last:sm:pr-0"
                >
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[#C89B4B]/35 bg-[#C89B4B]/10 text-[#C89B4B]">
                    <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[15px] sm:text-xl lg:text-[1.35rem] font-bold tracking-[-0.025em] text-white leading-tight">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[#E5C17B]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-400 hidden sm:block">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
