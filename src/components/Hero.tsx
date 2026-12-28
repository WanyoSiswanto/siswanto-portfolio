"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-[#181D24]/[0.06] bg-[#F5F3EF]"
    >
      {/* Subtle ambient background washes matching reference atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,#F3E7E0_0%,transparent_72%)] opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 -bottom-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,#E2E5F8_0%,transparent_72%)] opacity-55"
      />

      <div className="editorial-container relative">
        <div className="grid grid-cols-1 items-end gap-8 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-14">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pb-4 lg:col-span-6 lg:pb-16"
          >
            <p className="eyebrow-label">HALO, SAYA {PROFILE.name.toUpperCase()}</p>

            <h1 className="font-editorial mt-4 text-[2.25rem] leading-[1.08] font-medium tracking-[-0.02em] text-[#181D24] sm:text-[2.85rem] lg:text-[3.55rem] xl:text-[4rem]">
              Menjaga mutu farmasi dengan validasi yang{" "}
              <span className="text-[#666ED4]">presisi</span>.
            </h1>

            <p className="mt-5 max-w-[500px] text-[15px] leading-[1.68] text-[#4E5563] sm:text-[16.5px]">
              {PROFILE.title} dengan{" "}
              <span className="font-medium text-[#181D24]">
                {PROFILE.experienceYears} pengalaman CPOB/GMP
              </span>{" "}
              — mencakup IQ/OQ/PQ, validasi sterilisasi &amp; Media Fill, HVAC
              cleanroom, kalibrasi, CSV, serta pengolahan data SQL.
            </p>

            {/* Primary & Secondary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#181D24] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-[0_6px_18px_-8px_rgba(24,29,36,0.35)] transition-all hover:bg-[#2B3340]"
              >
                <span>Lihat Portofolio</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href={PROFILE.cvPath}
                download
                className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:text-[#4F56B8]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#181D24]/25 bg-white/70 transition-colors group-hover:border-[#4F56B8] group-hover:bg-[#E9ECFA]/70">
                  <FileDown className="h-4 w-4" strokeWidth={1.65} />
                </span>
                <span>Unduh CV PDF</span>
              </a>
            </div>

            {/* Subtle Desktop Scroll Cue */}
            <a
              href="#proyek"
              className="mt-14 hidden items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#747B8A] transition-colors hover:text-[#181D24] lg:inline-flex"
            >
              <span
                aria-hidden="true"
                className="inline-block h-6 w-px bg-[#181D24]/25"
              />
              <span>Scroll Down</span>
            </a>
          </motion.div>

          {/* Right Column: Portrait Cutout Over Periwinkle Backing Disc + Frosted Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-center justify-end lg:col-span-6 lg:items-end"
          >
            {/* Portrait Stage */}
            <div className="relative flex w-full max-w-[490px] items-end justify-center pt-4 lg:max-w-[540px]">
              {/* Periwinkle-lavender circular disc engineered for white-shirt figure-ground contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 h-[290px] w-[290px] -translate-x-1/2 rounded-full bg-[linear-gradient(155deg,#C5C9EE_0%,#D9DCF5_55%,#ECE9F4_100%)] sm:bottom-6 sm:h-[380px] sm:w-[380px] lg:bottom-8 lg:h-[430px] lg:w-[430px]"
              />

              {/* Subtle inner ring for crisp optical framing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 h-[290px] w-[290px] -translate-x-1/2 rounded-full border border-white/50 sm:bottom-6 sm:h-[380px] sm:w-[380px] lg:bottom-8 lg:h-[430px] lg:w-[430px]"
              />

              {/* Flush-bottom transparent portrait */}
              <Image
                src={PROFILE.portraitPath}
                alt={PROFILE.portraitAlt}
                width={864}
                height={1152}
                priority
                className="relative z-10 h-[350px] w-auto -translate-x-1.5 select-none object-contain object-bottom [filter:drop-shadow(0_16px_26px_rgba(24,29,36,0.10))] sm:h-[440px] lg:h-[520px] xl:h-[550px]"
              />

              {/* Floating Frosted Status Card (overlaps bottom-right on sm+, docks cleanly below on mobile) */}
              <div className="hidden sm:block sm:absolute sm:right-1 sm:bottom-7 sm:z-20 sm:w-[264px]">
                <StatusCard />
              </div>
            </div>

            {/* Mobile docked status card so it never obscures portrait or overflows */}
            <div className="z-20 mt-4 mb-8 w-full max-w-[360px] sm:hidden">
              <StatusCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatusCard() {
  return (
    <div className="rounded-2xl border border-white/95 bg-white/85 p-4 shadow-[0_14px_34px_-12px_rgba(24,29,36,0.12)] backdrop-blur-md sm:p-5">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-[#22A06B]"
        />
        <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#4E5563]">
          Terbuka Untuk Peluang
        </span>
      </div>
      <p className="mt-2 text-[13.5px] font-semibold leading-snug text-[#181D24]">
        {PROFILE.currentRole} · {PROFILE.company}
      </p>
      <p className="mt-0.5 text-[12px] leading-relaxed text-[#4E5563]">
        {PROFILE.location}
      </p>
      <a
        href="#kontak"
        className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8] transition-colors hover:text-[#181D24]"
      >
        <span>Hubungi Saya</span>
        <ArrowRight className="h-3 w-3" strokeWidth={1.85} />
      </a>
    </div>
  );
}
