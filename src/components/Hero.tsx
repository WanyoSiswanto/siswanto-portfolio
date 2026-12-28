import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LinkedInIcon } from "./LinkedInIcon";

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative scroll-mt-20 border-b border-[#C8B48A]/55 paper-grain"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        {/* Editorial Dossier Top Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-6 mb-8 sm:mb-10 border-b border-[#C8B48A]/50">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#5C6E63]">
            <span className="whitespace-nowrap font-semibold text-[#1E3B2F]">DOSSIER // 00</span>
            <span className="text-[#C8B48A]" aria-hidden="true">
              /
            </span>
            <span>{PROFILE.title}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#42584D]">
            <MapPin className="h-3.5 w-3.5 text-[#7F8C6A]" strokeWidth={1.8} />
            <span>
              {PROFILE.location} ({PROFILE.locationNote})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] font-extrabold tracking-[-0.03em] text-[#1E3B2F] leading-[1.12]">
              Menjaga Kepatuhan GMP &amp; Keandalan Sistem Farmasi Melalui{" "}
              <span className="underline decoration-[#C8B48A] decoration-2 underline-offset-[6px]">
                Validasi Presisi
              </span>{" "}
              dan Pendekatan Data.
            </h1>

            <p className="mt-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#324A3F] max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Expertise Badges */}
            <div
              className="mt-7 flex flex-wrap items-center gap-2"
              aria-label="Keahlian utama"
            >
              {PROFILE.heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center border border-[#C8B48A] bg-[#FBF8F2] px-3 py-1.5 font-mono text-xs font-medium text-[#1E3B2F] tracking-wide"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#kontak"
                id="hero-cta-contact"
                className="inline-flex items-center gap-2.5 border border-[#1E3B2F] bg-[#1E3B2F] px-5 sm:px-6 py-3 text-sm font-semibold text-[#F5F0E6] transition-all duration-200 hover:bg-[#294E3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3B2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E6]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
                <span>Hubungi Saya</span>
              </a>

              <a
                href="#pengalaman"
                id="hero-cta-experience"
                className="inline-flex items-center gap-2 border border-[#1E3B2F]/35 bg-[#FBF8F2] px-5 py-3 text-sm font-semibold text-[#1E3B2F] transition-colors duration-200 hover:border-[#1E3B2F] hover:bg-[#ECE4D5]"
              >
                <span>Rekam Jejak 12+ Tahun</span>
                <ArrowDownRight className="h-4 w-4 text-[#7F8C6A]" strokeWidth={1.9} />
              </a>

              <a
                href={PROFILE.cvHref}
                download="CV-Siswanto-Validation-Qualification.pdf"
                id="hero-cta-cv"
                className="inline-flex items-center gap-2 px-2 py-2.5 font-mono text-xs font-medium text-[#42584D] underline decoration-[#C8B48A] underline-offset-4 transition-colors hover:text-[#1E3B2F]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Unduh CV (.PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Technical Dossier Card */}
          <aside
            aria-label="Ringkasan profil teknis"
            className="lg:col-span-5 xl:col-span-4 border border-[#C8B48A] bg-[#FBF8F2] shadow-[6px_6px_0_rgba(200,180,138,0.28)]"
          >
            <div className="flex items-center justify-between border-b border-[#C8B48A]/65 bg-[#ECE4D5]/70 px-5 py-3.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E3B2F]">
                Profil Ringkas
              </span>
              <span className="font-mono text-[11px] text-[#5C6E63]">
                REV · 2026
              </span>
            </div>

            <div className="divide-y divide-[#C8B48A]/40 px-5">
              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F8C6A]">
                  Nama &amp; Peran
                </p>
                <p className="mt-1 text-base font-bold text-[#1E3B2F]">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#42584D] mt-0.5">
                  {PROFILE.title}
                </p>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F8C6A]">
                  Posisi Saat Ini
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1E3B2F]">
                  Qualification Staff — PT Holi Pharma
                </p>
                <p className="font-mono text-[11px] text-[#5C6E63] mt-0.5">
                  Des 2025 – Sekarang
                </p>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F8C6A]">
                  Acuan Standar &amp; Regulasi
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["CPOB / PIC/S GMP", "ISO 14644", "GAMP 5", "21 CFR Part 11"].map(
                    (std) => (
                      <span
                        key={std}
                        className="border border-[#C8B48A]/70 bg-[#F5F0E6] px-2 py-0.5 font-mono text-[11px] text-[#324A3F]"
                      >
                        {std}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F8C6A]">
                  Kombinasi Latar Belakang
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#324A3F]">
                  SMK Analis Kimia · 12+ Thn Validasi Farmasi · S1 Teknik
                  Informatika UNIKOM (Nov 2025)
                </p>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-2">
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#1E3B2F] hover:text-[#7F8C6A] transition-colors"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{PROFILE.linkedinDisplay}</span>
                </a>
                <span className="font-mono text-[11px] text-[#5C6E63]">
                  ID · Bandung
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
