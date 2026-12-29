"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * 5A: Qualification Timeline / V-Model Flow with Red Rework Warning Loop from OQ
 * URS -> FAT/SAT -> IQ -> OQ -> PQ -> Regular Use
 */
export function QualificationTimelineDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  const nodes = [
    { x: 18, w: 72, code: "URS", sub: isEn ? "User Specs" : "Kebutuhan" },
    { x: 104, w: 76, code: "FAT/SAT", sub: isEn ? "Factory/Site" : "Uji Awal" },
    { x: 194, w: 64, code: "IQ", sub: isEn ? "Install" : "Instalasi" },
    { x: 272, w: 72, code: "OQ", sub: isEn ? "Operation" : "Operasi", warn: true },
    { x: 358, w: 64, code: "PQ", sub: isEn ? "Process" : "Kinerja" },
    { x: 436, w: 86, code: isEn ? "RELEASE" : "REGULER", sub: isEn ? "Regular Use" : "Operasi Rutin", ok: true },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 5A · QUALIFICATION TIMELINE"
            : "DIAGRAM 5A · ALUR KUALIFIKASI"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#B91C1C]">
          {isEn ? "OQ Rework Risk Loop" : "Risiko Rework di OQ"}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 270"
          role="img"
          aria-label={
            isEn
              ? "Qualification timeline from URS through FAT/SAT, IQ, OQ, PQ to regular use with a red rework warning loop from OQ back to URS and FAT"
              : "Diagram alur kualifikasi dari URS, FAT/SAT, IQ, OQ, PQ hingga operasi reguler dengan panah peringatan merah dari OQ kembali ke URS dan FAT"
          }
          className="h-auto w-full"
        >
          {/* Early Filter Bracket (URS + FAT) */}
          <path
            d="M22 48 L22 36 L176 36 L176 48"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.5"
          />
          <rect x="34" y="14" width="130" height="20" rx="5" fill="#F0FDFA" stroke="#0F766E" strokeOpacity="0.45" />
          <text
            x="99"
            y="27"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "EARLY RISK FILTER" : "FILTER RISIKO DINI"}
          </text>

          {/* Main Lifecycle Nodes */}
          {nodes.map((n, i) => {
            const fill = n.warn
              ? "#FEF2F2"
              : n.ok
                ? "#F0FDFA"
                : i <= 1
                  ? "#E9ECFA"
                  : "#F8F7F4";
            const stroke = n.warn
              ? "#B91C1C"
              : n.ok
                ? "#0F766E"
                : i <= 1
                  ? "#4F56B8"
                  : "#181D24";
            const strokeOpacity = n.warn || n.ok || i <= 1 ? 0.85 : 0.25;
            const titleColor = n.warn
              ? "#B91C1C"
              : n.ok
                ? "#0F766E"
                : "#181D24";

            return (
              <g key={n.code}>
                <rect
                  x={n.x}
                  y="62"
                  width={n.w}
                  height="64"
                  rx="10"
                  fill={fill}
                  stroke={stroke}
                  strokeOpacity={strokeOpacity}
                  strokeWidth={n.warn ? "1.8" : "1.4"}
                />
                <text
                  x={n.x + n.w / 2}
                  y="89"
                  textAnchor="middle"
                  fill={titleColor}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono), monospace"
                >
                  {n.code}
                </text>
                <text
                  x={n.x + n.w / 2}
                  y="108"
                  textAnchor="middle"
                  fill="#4E5563"
                  fontSize="9.5"
                  fontFamily="var(--font-sans), sans-serif"
                >
                  {n.sub}
                </text>

                {/* Forward Arrow to next node */}
                {i < nodes.length - 1 && (
                  <g>
                    <line
                      x1={n.x + n.w + 2}
                      y1="94"
                      x2={nodes[i + 1].x - 5}
                      y2="94"
                      stroke="#181D24"
                      strokeOpacity="0.65"
                      strokeWidth="1.6"
                    />
                    <polygon
                      points={`${nodes[i + 1].x - 1},94 ${nodes[i + 1].x - 7},90 ${nodes[i + 1].x - 7},98`}
                      fill="#181D24"
                      fillOpacity="0.7"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Red Rework Loop from OQ back to URS / FAT */}
          <path
            d="M308 126 L308 192 Q308 206 294 206 L70 206 Q54 206 54 192 L54 134"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <polygon points="54,128 49,137 59,137" fill="#B91C1C" />

          {/* Red Warning Callout Pill on Loop */}
          <rect
            x="92"
            y="180"
            width="180"
            height="48"
            rx="10"
            fill="#FEF2F2"
            stroke="#B91C1C"
            strokeWidth="1.4"
          />
          <text
            x="182"
            y="200"
            textAnchor="middle"
            fill="#B91C1C"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "HIGH COST & DELAY RISK" : "RISIKO BIAYA & WAKTU TINGGI"}
          </text>
          <text
            x="182"
            y="216"
            textAnchor="middle"
            fill="#7F1D1D"
            fontSize="9.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Physical mod & firmware re-coding"
              : "Modifikasi fisik & re-coding firmware"}
          </text>

          {/* Bottom Context Note inside SVG */}
          <text
            x="270"
            y="254"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="10"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Late findings at OQ force re-documentation, vendor re-coding, and full re-testing"
              : "Temuan terlambat di OQ memicu modifikasi, re-coding vendor, dan uji ulang menyeluruh"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * 5B: Cost & Effort Impact Curve (Early URS/FAT vs Late OQ Discovery)
 */
export function ChangeImpactCurveDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 5B · COST OF LATE CHANGE"
            : "DIAGRAM 5B · DAMPAK PERUBAHAN"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          {isEn ? "URS/FAT vs. OQ Phase" : "Fase URS/FAT vs. OQ"}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 270"
          role="img"
          aria-label={
            isEn
              ? "Curve comparing low cost and fast resolution when catching gaps at URS or FAT versus high cost and delay during OQ"
              : "Kurva perbandingan dampak biaya dan waktu antara menemukan celah di tahap URS/FAT dibandingkan saat sudah masuk tahap OQ"
          }
          className="h-auto w-full"
        >
          <defs>
            <linearGradient id="impactArea" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#D97706" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#B91C1C" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="impactStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="55%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>

          {/* Axes */}
          <line x1="64" y1="24" x2="64" y2="214" stroke="#181D24" strokeOpacity="0.3" strokeWidth="1.5" />
          <line x1="64" y1="214" x2="508" y2="214" stroke="#181D24" strokeOpacity="0.3" strokeWidth="1.5" />

          {/* Horizontal reference grid */}
          <line x1="64" y1="154" x2="508" y2="154" stroke="#181D24" strokeOpacity="0.08" strokeDasharray="4 4" />
          <line x1="64" y1="94" x2="508" y2="94" stroke="#181D24" strokeOpacity="0.08" strokeDasharray="4 4" />

          {/* Y-Axis Label */}
          <text
            x="22"
            y="120"
            textAnchor="middle"
            transform="rotate(-90 22 120)"
            fill="#4E5563"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "TIME & COST IMPACT" : "BIAYA & WAKTU"}
          </text>

          {/* Filled area under exponential curve */}
          <path
            d="M84 198 C170 195, 250 182, 330 138 C390 104, 434 62, 478 36 L478 214 L84 214 Z"
            fill="url(#impactArea)"
          />

          {/* Exponential Curve */}
          <path
            d="M84 198 C170 195, 250 182, 330 138 C390 104, 434 62, 478 36"
            fill="none"
            stroke="url(#impactStroke)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Phase Markers on Curve */}
          {/* URS */}
          <circle cx="96" cy="197" r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* FAT */}
          <circle cx="192" cy="189" r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* SAT/IQ */}
          <circle cx="290" cy="158" r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* OQ */}
          <circle cx="394" cy="96" r="6.5" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.8" />
          {/* PQ */}
          <circle cx="476" cy="37" r="5.5" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* X-Axis Phase Labels */}
          <text x="96" y="234" textAnchor="middle" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">URS</text>
          <text x="192" y="234" textAnchor="middle" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">FAT</text>
          <text x="290" y="234" textAnchor="middle" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">SAT/IQ</text>
          <text x="394" y="234" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono), monospace">OQ</text>
          <text x="476" y="234" textAnchor="middle" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">PQ</text>

          {/* Callout 1: Early Green Zone (URS/FAT) */}
          <rect x="86" y="108" width="166" height="50" rx="9" fill="#F0FDFA" stroke="#0F766E" strokeOpacity="0.5" />
          <text x="98" y="127" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
            {isEn ? "URS / FAT (OPTIMAL)" : "URS / FAT (OPTIMAL)"}
          </text>
          <text x="98" y="143" fill="#181D24" fontSize="9.5" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Fast spec fix & design update" : "Cepat, murah, revisi desain awal"}
          </text>
          <line x1="152" y1="158" x2="186" y2="184" stroke="#0F766E" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Callout 2: Late Red Zone (OQ) */}
          <rect x="266" y="26" width="166" height="52" rx="9" fill="#FEF2F2" stroke="#B91C1C" strokeOpacity="0.55" />
          <text x="278" y="45" fill="#B91C1C" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
            {isEn ? "OQ PHASE (COSTLY)" : "TAHAP OQ (MAHAL & LAMA)"}
          </text>
          <text x="278" y="61" fill="#7F1D1D" fontSize="9.5" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Re-coding, hardware mod & re-test" : "Re-coding, modifikasi & uji ulang"}
          </text>
          <line x1="372" y1="78" x2="390" y2="91" stroke="#B91C1C" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Bottom Caption */}
          <text
            x="286"
            y="258"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="10"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Sharper URS & early CSV screening prevent downstream schedule delays"
              : "Kajian URS & skrining CSV sejak awal mencegah keterlambatan di fase hilir"}
          </text>
        </svg>
      </div>
    </div>
  );
}
