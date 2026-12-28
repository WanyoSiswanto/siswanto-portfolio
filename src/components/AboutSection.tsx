"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, CheckCircle2 } from "lucide-react";
import { ABOUT_FACTS } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[#FFFFFF] text-[#111827] py-20 sm:py-24 lg:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Asymmetric Left Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center rounded-full border border-[#C89B4B]/45 bg-[#C89B4B]/10 px-4 py-1.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6F22]">
                ABOUT ME
              </span>
            </div>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-[-0.03em] text-[#111827] leading-[1.12]">
              Built on GMP Integrity,{" "}
              <span className="text-[#9A6F22]">Driven by Data</span>
            </h2>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4B5563]">
              01 // VALIDATION · QUALITY SYSTEM · INFORMATICS
            </p>

            {/* Quick Executive Facts Card */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 sm:p-6 space-y-4">
              {ABOUT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-slate-200/80 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A6F22]">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium leading-relaxed text-[#111827]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Asymmetric Right Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-6"
          >
            <p className="text-lg sm:text-xl font-semibold leading-[1.6] text-[#111827]">
              Lebih dari 12 tahun di industri manufaktur farmasi membentuk
              standar kerja saya: setiap protokol harus terukur, setiap data
              pengujian harus tertelusur, dan setiap penyimpangan harus
              diselesaikan hingga akar masalahnya.
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.8] text-[#4B5563]">
              <p>
                Perjalanan karier saya di{" "}
                <strong className="font-semibold text-[#111827]">
                  PT Rohto Laboratories Indonesia
                </strong>
                ,{" "}
                <strong className="font-semibold text-[#111827]">
                  PT Meprofarm
                </strong>
                , hingga saat ini di{" "}
                <strong className="font-semibold text-[#111827]">
                  PT Holi Pharma
                </strong>{" "}
                mencakup pelaksanaan dan koordinasi Installation Qualification
                (IQ), Operational Qualification (OQ), Performance Qualification
                (PQ), Process Validation, Sterilization Validation (Media Fill),
                kalibrasi instrumen, hingga dukungan Computer System Validation
                (CSV).
              </p>
              <p>
                Berawal dari latar belakang{" "}
                <strong className="font-semibold text-[#111827]">
                  SMK Analis Kimia (SMK Chemica Bandung)
                </strong>{" "}
                dan diperkuat gelar{" "}
                <strong className="font-semibold text-[#111827]">
                  S1 Teknik Informatika UNIKOM (lulus November 2025)
                </strong>{" "}
                serta pelatihan Data Analyst di Refocus Academy (2023), saya
                memadukan ketelitian laboratorium farmasi dengan kemampuan
                pengolahan data (Excel, SQL, Python, Power BI) untuk mendukung
                keputusan mutu berbasis bukti.
              </p>
              <p>
                Saya fasih berbahasa{" "}
                <strong className="font-semibold text-[#111827]">
                  Indonesia (Native)
                </strong>{" "}
                dan memiliki kemampuan{" "}
                <strong className="font-semibold text-[#111827]">
                  Bahasa Inggris Pasif
                </strong>{" "}
                untuk membaca serta memahami SOP, protokol validasi, manual
                peralatan, dan pedoman regulasi GMP/ISO/GAMP 5 secara akurat.
              </p>
            </div>

            {/* Key Value Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Koordinasi lintas departemen QA, Produksi, Engineering & Vendor",
                "Evaluasi ketat data uji teknis & laboratorium (BI, Endotoxin, Mapping)",
                "Dokumentasi Quality System sistematis & tepat tenggat waktu",
                "Analisis tren data validasi & kalibrasi menggunakan SQL, Python & Power BI",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA]/80 p-3.5"
                >
                  <CheckCircle2
                    className="h-4 w-4 mt-0.5 shrink-0 text-[#C89B4B]"
                    strokeWidth={2.2}
                  />
                  <span className="text-xs sm:text-[13px] leading-snug text-[#111827] font-medium">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Gold CTA Button */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                id="about-cta-experience"
                className="inline-flex items-center gap-2 rounded-full bg-[#C89B4B] px-7 py-3.5 text-sm font-bold text-[#0F1B29] shadow-[0_8px_24px_rgba(200,155,75,0.28)] transition-all duration-200 hover:bg-[#D8AD5E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1B29]"
              >
                <span>Lihat Pengalaman</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href="#expertise"
                className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563] underline decoration-[#C89B4B] underline-offset-4 hover:text-[#111827] transition-colors"
              >
                Jelajahi Keahlian Inti
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
