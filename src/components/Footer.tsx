"use client";

import { useState } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LinkedInIcon } from "./LinkedInIcon";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  return (
    <footer id="kontak" className="scroll-mt-20 bg-[#1E3B2F] text-[#F5F0E6]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-16 pb-10 sm:pt-20 sm:pb-12">
        {/* Top CTA Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C8B48A]/30">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#C8B48A]">
                06
              </span>
              <span className="h-px w-8 bg-[#C8B48A]/70" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8B48A]">
                Kontak Profesional
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F0E6] leading-tight">
              Terbuka untuk Diskusi Teknis Validasi, Kolaborasi, maupun Peluang
              Profesional.
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#F5F0E6]/80 max-w-xl">
              Silakan hubungi saya melalui email, telepon/WhatsApp, atau LinkedIn
              untuk pembahasan seputar kualifikasi peralatan farmasi, validasi
              sterilisasi &amp; HVAC, CSV, maupun inisiatif digitalisasi data
              validasi.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-cta-whatsapp"
                className="inline-flex items-center gap-2 border border-[#C8B48A] bg-[#C8B48A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3B2F] transition-colors hover:bg-[#D6C5A0]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.9} />
                <span>Hubungi via WhatsApp</span>
              </a>

              <a
                href={PROFILE.cvHref}
                download="CV-Siswanto-Validation-Qualification.pdf"
                id="footer-cta-cv"
                className="inline-flex items-center gap-2 border border-[#F5F0E6]/35 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F0E6] transition-colors hover:border-[#C8B48A] hover:text-[#C8B48A]"
              >
                <Download className="h-4 w-4" strokeWidth={1.9} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Contact Details Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="border border-[#C8B48A]/35 bg-[#162D24] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#C8B48A]">
                  <Mail className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    Email
                  </span>
                </div>
                <a
                  href={PROFILE.emailHref}
                  className="mt-3 block font-mono text-xs font-medium text-[#F5F0E6] break-words hover:text-[#C8B48A] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                id="footer-copy-email"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C8B48A] hover:text-[#F5F0E6] transition-colors cursor-pointer w-fit"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Email tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Salin alamat email</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="border border-[#C8B48A]/35 bg-[#162D24] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#C8B48A]">
                  <Phone className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    Telepon / WA
                  </span>
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-3 block font-mono text-sm font-medium text-[#F5F0E6] hover:text-[#C8B48A] transition-colors"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
              <span className="mt-4 font-mono text-[11px] text-[#F5F0E6]/65">
                Respons cepat via pesan &amp; telepon
              </span>
            </div>

            {/* LinkedIn */}
            <div className="border border-[#C8B48A]/35 bg-[#162D24] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#C8B48A]">
                  <LinkedInIcon className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    LinkedIn
                  </span>
                </div>
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block font-mono text-xs font-medium text-[#F5F0E6] hover:text-[#C8B48A] transition-colors whitespace-nowrap overflow-hidden text-ellipsis"
                  title={PROFILE.linkedinDisplay}
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </div>
              <span className="mt-4 font-mono text-[11px] text-[#F5F0E6]/65">
                Jejaring profesional &amp; artikel
              </span>
            </div>

            {/* Location */}
            <div className="border border-[#C8B48A]/35 bg-[#162D24] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#C8B48A]">
                  <MapPin className="h-4 w-4" strokeWidth={1.8} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    Domisili
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[#F5F0E6] leading-snug">
                  {PROFILE.location}
                </p>
              </div>
              <span className="mt-4 font-mono text-[11px] text-[#F5F0E6]/65">
                {PROFILE.locationNote} · Jawa Barat
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Back to Top */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#F5F0E6]/70">
            © 2026 {PROFILE.name} — {PROFILE.title}.
          </p>
          <a
            href="#beranda"
            id="footer-back-to-top"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C8B48A] hover:text-[#F5F0E6] transition-colors"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.9} />
          </a>
        </div>
      </div>
    </footer>
  );
}
