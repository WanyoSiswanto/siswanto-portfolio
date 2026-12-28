"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  return (
    <footer
      id="kontak"
      className="bg-[var(--color-paper-2)] text-[var(--color-ink)] border-t-4 border-[var(--color-ink)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-14 pb-12 sm:pt-20 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[var(--color-rule-2)]">
          <div className="lg:col-span-6">
            <h2 className="editorial-display text-[clamp(2.35rem,4.5vw,3.6rem)] leading-[0.96]">
              Diskusi validasi atau peluang kerja.
            </h2>
            <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.6] text-[var(--color-ink-2)] max-w-[44ch]">
              Hubungi saya melalui surat elektronik, telepon, WhatsApp, atau
              LinkedIn untuk kebutuhan validasi farmasi, kualifikasi peralatan,
              dan pengolahan data mutu.
            </p>
          </div>

          <dl className="lg:col-span-6 divide-y divide-[var(--color-rule)] border-t border-[var(--color-rule)] lg:border-t-0">
            <div className="py-4 first:lg:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                Email
              </dt>
              <dd className="sm:col-span-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <a
                  href={PROFILE.emailHref}
                  className="editorial-ui text-base editorial-link"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  id="footer-copy-email"
                  onClick={handleCopyEmail}
                  className="editorial-ui text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] cursor-pointer transition-[color] duration-150"
                >
                  {copied ? "Tersalin" : "Salin alamat"}
                </button>
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                Telepon dan WhatsApp
              </dt>
              <dd className="sm:col-span-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <a
                  href={PROFILE.phoneHref}
                  className="editorial-ui text-base editorial-link"
                >
                  {PROFILE.phoneRaw}
                </a>
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-cta-whatsapp"
                  className="editorial-ui text-sm editorial-link"
                >
                  Kirim WhatsApp
                </a>
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                LinkedIn
              </dt>
              <dd className="sm:col-span-8">
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-ui text-base editorial-link"
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                Domisili
              </dt>
              <dd className="sm:col-span-8 text-base text-[var(--color-ink)]">
                {PROFILE.location}
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                Curriculum Vitae
              </dt>
              <dd className="sm:col-span-8">
                <a
                  href={PROFILE.cvHref}
                  download="CV-Siswanto-Validation-Qualification.pdf"
                  id="footer-cta-cv"
                  className="editorial-ui text-base editorial-link"
                >
                  Unduh CV dalam format PDF
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="editorial-ui text-sm text-[var(--color-muted)]">
            Siswanto, 2026.
          </p>
          <a
            href="#top"
            id="footer-back-to-top"
            className="editorial-ui text-sm editorial-link"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
