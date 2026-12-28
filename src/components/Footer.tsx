"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    <footer
      id="contact"
      className="scroll-mt-24 bg-[#0F1B29] navy-texture text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-20 pb-10 sm:pt-24 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10"
        >
          {/* Left Executive Closing CTA */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B4B]">
              04 // CONTACT
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white leading-tight">
              Siap Berkontribusi dalam{" "}
              <span className="text-[#C89B4B]">Kepatuhan GMP &amp; Validasi</span>{" "}
              Perusahaan Anda.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-xl">
              Terbuka untuk diskusi peran Validation &amp; Qualification
              Specialist / Supervisor, kolaborasi teknis GMP &amp; CSV, maupun
              inisiatif pemanfaatan data validasi di area Bandung Barat,
              Padalarang, dan sekitarnya.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-cta-whatsapp"
                className="inline-flex items-center gap-2 rounded-full bg-[#C89B4B] px-6 py-3 text-xs sm:text-sm font-bold text-[#0F1B29] transition-all duration-200 hover:bg-[#D8AD5E] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.1} />
                <span>Hubungi via WhatsApp</span>
              </a>

              <a
                href={PROFILE.cvHref}
                download="CV-Siswanto-Validation-Qualification.pdf"
                id="footer-cta-cv"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#C89B4B] hover:text-[#C89B4B]"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right 4 Contact Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 flex flex-col justify-between transition-colors hover:border-[#C89B4B]/45">
              <div>
                <div className="flex items-center justify-between text-[#C89B4B]">
                  <Mail className="h-4 w-4" strokeWidth={1.9} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Email
                  </span>
                </div>
                <a
                  href={PROFILE.emailHref}
                  className="mt-3 block font-mono text-xs font-medium text-white hover:text-[#C89B4B] transition-colors break-words"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                id="footer-copy-email"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C89B4B] hover:text-white transition-colors cursor-pointer w-fit"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>Email tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                    <span>Salin alamat email</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone / WA */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 flex flex-col justify-between transition-colors hover:border-[#C89B4B]/45">
              <div>
                <div className="flex items-center justify-between text-[#C89B4B]">
                  <Phone className="h-4 w-4" strokeWidth={1.9} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    WA / HP
                  </span>
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-3 block font-mono text-sm font-semibold text-white hover:text-[#C89B4B] transition-colors"
                >
                  {PROFILE.phoneRaw}
                </a>
              </div>
              <span className="mt-4 font-mono text-[11px] text-slate-400">
                Aktif WhatsApp &amp; telepon langsung
              </span>
            </div>

            {/* LinkedIn */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 flex flex-col justify-between transition-colors hover:border-[#C89B4B]/45">
              <div>
                <div className="flex items-center justify-between text-[#C89B4B]">
                  <LinkedInIcon className="h-4 w-4" strokeWidth={1.9} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    LinkedIn
                  </span>
                </div>
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={PROFILE.linkedinDisplay}
                  className="mt-3 block font-mono text-[11px] xl:text-xs font-medium text-white hover:text-[#C89B4B] transition-colors whitespace-nowrap"
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </div>
              <span className="mt-4 font-mono text-[11px] text-slate-400">
                Profil profesional &amp; seri edukasi
              </span>
            </div>

            {/* Location */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 flex flex-col justify-between transition-colors hover:border-[#C89B4B]/45">
              <div>
                <div className="flex items-center justify-between text-[#C89B4B]">
                  <MapPin className="h-4 w-4" strokeWidth={1.9} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Lokasi
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-white leading-snug">
                  {PROFILE.locationShort}
                </p>
              </div>
              <span className="mt-4 font-mono text-[11px] text-slate-400">
                {PROFILE.locationNote} · Jawa Barat
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-slate-400">
            © 2026 {PROFILE.name} — {PROFILE.title}.
          </p>
          <a
            href="#hero"
            id="footer-back-to-top"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C89B4B] hover:text-white transition-colors"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
