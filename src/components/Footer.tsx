"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_COPY } from "@/data/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const { profile, footer } = PORTFOLIO_COPY[lang];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="kontak" className="bg-[#F5F3EF] pt-20 pb-10 sm:pt-24">
      <div className="editorial-container">
        {/* Elevated Editorial Contact Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#181D24]/[0.07] bg-white p-7 shadow-[0_14px_38px_-18px_rgba(24,29,36,0.10)] sm:p-11 lg:p-14">
          {/* Subtle ambient lavender-blush wash in top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,#E9ECFA_0%,transparent_70%)] opacity-80"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Invitation & Primary Actions */}
            <div className="lg:col-span-6">
              <p className="eyebrow-label">{footer.eyebrow}</p>
              <h2 className="font-editorial mt-3 text-[1.9rem] leading-[1.14] font-medium tracking-[-0.018em] text-[#181D24] sm:text-[2.45rem]">
                {footer.heading}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.68] text-[#4E5563]">
                {footer.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C]"
                >
                  <span>{footer.whatsappCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>

                <a
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#181D24]/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
                >
                  <FileDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{footer.downloadCv}</span>
                </a>
              </div>
            </div>

            {/* Right Direct Contact Rows */}
            <div className="lg:col-span-6">
              <dl className="divide-y divide-[#181D24]/[0.08]">
                {/* Email + 1-click Copy */}
                <div className="flex flex-col justify-between gap-2 py-4 first:pt-0 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                      <Mail className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#747B8A]">
                        {footer.emailLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${profile.email}`}
                          className="text-[14.5px] font-medium text-[#181D24] transition-colors hover:text-[#4F56B8]"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#181D24]/15 bg-[#F5F3EF] px-3.5 py-1.5 text-xs font-medium text-[#181D24] transition-colors hover:border-[#4F56B8] hover:text-[#4F56B8]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#22A06B]"
                          strokeWidth={2}
                        />
                        <span>{footer.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{footer.copy}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-start gap-3 py-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                    <Phone className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#747B8A]">
                      {footer.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={profile.phoneHref}
                        className="text-[14.5px] font-medium text-[#181D24] transition-colors hover:text-[#4F56B8]"
                      >
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3 py-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#747B8A]">
                      {footer.linkedinLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14.5px] font-medium text-[#181D24] transition-colors hover:text-[#4F56B8]"
                      >
                        {profile.linkedinLabel}
                      </a>
                    </dd>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3 py-4 last:pb-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9ECFA] text-[#4F56B8]">
                    <MapPin className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#747B8A]">
                      {footer.locationLabel}
                    </dt>
                    <dd className="mt-0.5 text-[14.5px] font-medium text-[#181D24]">
                      {profile.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#181D24]/[0.08] pt-6 text-xs text-[#747B8A] sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-lg font-bold text-[#181D24]">
              S<span className="text-[#666ED4]">.</span>
            </span>
            <span>
              © {new Date().getFullYear()} {profile.name} · {profile.title}
            </span>
          </div>

          <a
            href="#beranda"
            className="inline-flex items-center gap-1.5 font-medium text-[#4E5563] transition-colors hover:text-[#181D24]"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
