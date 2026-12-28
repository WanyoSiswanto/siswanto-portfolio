import {
  ArrowUpRight,
  Database,
  Info,
  Layers,
  Terminal,
} from "lucide-react";
import { LINKEDIN_POST_SLOTS, PROFILE } from "@/data/portfolio";
import { LinkedInIcon } from "./LinkedInIcon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ItInnovation() {
  return (
    <section
      id="inovasi-it"
      className="scroll-mt-20 border-b border-[#C8B48A]/55 bg-[#ECE4D5]/38 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Highlight IT & Inovasi Validasi"
            title="Menjembatani Kepatuhan Farmasi dengan Sistem Informasi & Analitik Data"
            description="Menggabungkan pengalaman lapangan validasi GMP dengan fondasi S1 Teknik Informatika dan Data Analytics untuk pelacakan kepatuhan yang lebih akurat."
          />
        </Reveal>

        {/* Two Main Innovation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Card 1: Web App Monitoring (7 cols) */}
          <Reveal className="lg:col-span-7">
            <article className="h-full flex flex-col justify-between border border-[#1E3B2F]/35 bg-[#FBF8F2] p-6 sm:p-8 shadow-[5px_5px_0_rgba(200,180,138,0.3)]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#C8B48A]/55">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7F8C6A]">
                    <Layers className="h-4 w-4" strokeWidth={1.8} />
                    <span>Proyek Inisiatif Pribadi · CSV &amp; Sistem Web</span>
                  </div>
                  <span className="border border-[#C8B48A] bg-[#F5F0E6] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1E3B2F]">
                    21 CFR Part 11 · GAMP 5
                  </span>
                </div>

                <h3 className="text-xl sm:text-[1.4rem] font-bold tracking-[-0.02em] text-[#1E3B2F] leading-snug">
                  Web App Monitoring Kualifikasi, Kalibrasi &amp; Validasi
                </h3>

                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.75] text-[#324A3F]">
                  Rancangan aplikasi berbasis web untuk memusatkan pemantauan
                  jadwal rekualifikasi peralatan, masa berlaku kalibrasi
                  instrumen, serta status dokumen validasi agar risiko keterlambatan
                  rekualifikasi dapat diminimalkan secara proaktif.
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Pemantauan jatuh tempo rekualifikasi & kalibrasi otomatis",
                    "Struktur hak akses berbasis peran (Role-Based Access Control)",
                    "Pencatatan riwayat perubahan (Audit Trail) mengacu prinsip ALCOA+",
                    "Pelacakan status deviasi & tindak lanjut dokumen validasi",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="border border-[#C8B48A]/55 bg-[#F5F0E6]/75 px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed text-[#1E3B2F]"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Honest Regulatory Transparency Note */}
                <div className="mt-6 flex items-start gap-3 border-l-2 border-[#1E3B2F] bg-[#ECE4D5]/75 px-4 py-3.5">
                  <Info
                    className="h-4 w-4 mt-0.5 shrink-0 text-[#1E3B2F]"
                    strokeWidth={1.9}
                  />
                  <p className="text-xs leading-relaxed text-[#324A3F]">
                    <strong className="font-semibold text-[#1E3B2F]">
                      Catatan Transparansi:
                    </strong>{" "}
                    Aplikasi ini merupakan sistem rancangan dan inisiatif
                    pengembangan pribadi yang dibangun berdasarkan prinsip 21 CFR
                    Part 11 &amp; GAMP 5 sebagai eksplorasi digitalisasi validasi —
                    tidak mengklaim telah melalui atau lulus audit regulasi resmi.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C8B48A]/40 flex flex-wrap gap-2">
                {[
                  "Prinsip 21 CFR Part 11",
                  "GAMP 5 Lifecycle",
                  "Audit Trail Design",
                  "Web & Database",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#1E3B2F] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F5F0E6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Card 2: Data Analytics (5 cols) */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <article className="h-full flex flex-col justify-between border border-[#C8B48A] bg-[#FBF8F2] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#C8B48A]/55">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7F8C6A]">
                    <Database className="h-4 w-4" strokeWidth={1.8} />
                    <span>Data Analytics</span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#5C6E63]">
                    REFOCUS ACADEMY · 2023
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1E3B2F] leading-snug">
                  Analitik Data untuk Tren Validasi &amp; Operasional Mutu
                </h3>

                <p className="mt-3.5 text-sm leading-[1.75] text-[#324A3F]">
                  Lulusan program intensif{" "}
                  <strong className="font-semibold text-[#1E3B2F]">
                    Refocus Academy (2023)
                  </strong>{" "}
                  yang diperkuat dengan gelar S1 Teknik Informatika UNIKOM.
                  Terbiasa mengolah dataset teknis agar keputusan validasi dan
                  pemantauan kepatuhan berbasis bukti numerik yang jelas.
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      tool: "SQL",
                      desc: "Query, agregasi, dan penarikan data historis jadwal kalibrasi & status aset.",
                    },
                    {
                      tool: "Python",
                      desc: "Pembersihan raw data logger suhu/RH, perhitungan statistik, dan otomasi analisis.",
                    },
                    {
                      tool: "Power BI",
                      desc: "Visualisasi dashboard kepatuhan jadwal rekualifikasi dan tren deviasi QA.",
                    },
                    {
                      tool: "Microsoft Excel",
                      desc: "Pemodelan spreadsheet verifikasi, formula dinamis, dan rekapitulasi data mapping.",
                    },
                  ].map((item) => (
                    <div
                      key={item.tool}
                      className="flex items-start gap-3 border-b border-[#C8B48A]/35 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#1E3B2F] bg-[#ECE4D5] px-2 py-0.5 shrink-0 min-w-[78px] justify-center">
                        <Terminal className="h-3 w-3 text-[#7F8C6A]" strokeWidth={2} />
                        {item.tool}
                      </span>
                      <p className="text-xs leading-relaxed text-[#42584D]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C8B48A]/40 font-mono text-[11px] text-[#5C6E63]">
                Fokus: Data Cleaning · Statistical Trend · Compliance Dashboard
              </div>
            </article>
          </Reveal>
        </div>

        {/* LinkedIn Articles / Educational Carousel Slots */}
        <Reveal delayMs={120}>
          <div className="border border-[#C8B48A] bg-[#FBF8F2] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-5 mb-6 border-b border-[#C8B48A]/50">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7F8C6A]">
                  <LinkedInIcon className="h-4 w-4" strokeWidth={1.8} />
                  <span>Berbagi Pengetahuan · LinkedIn</span>
                </div>
                <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#1E3B2F]">
                  Artikel &amp; Carousel Edukasi Validasi Farmasi
                </h3>
              </div>

              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                id="linkedin-education-all"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1E3B2F] underline decoration-[#C8B48A] underline-offset-4 hover:text-[#7F8C6A] transition-colors shrink-0"
              >
                <span>Kunjungi Profil LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {LINKEDIN_POST_SLOTS.map((post, idx) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-[#C8B48A]/70 bg-[#F5F0E6]/60 p-5 transition-all duration-200 hover:border-[#1E3B2F] hover:bg-[#F5F0E6]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7F8C6A]">
                        {post.format} · 0{idx + 1}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#7F8C6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E3B2F]"
                        strokeWidth={1.8}
                      />
                    </div>
                    <h4 className="text-sm sm:text-[15px] font-bold text-[#1E3B2F] leading-snug group-hover:underline decoration-[#C8B48A] underline-offset-4">
                      {post.title}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#42584D]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#C8B48A]/40 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#5C6E63]">
                      {post.topic}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#1E3B2F]">
                      Lihat di LinkedIn
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
