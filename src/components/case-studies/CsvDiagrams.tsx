"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * 5A: "Same Tool, Different Scope" Comparison
 * Standalone Analytical Balance (IQ-OQ-PQ / USP <1058>) vs LIMS-Integrated Balance (CSV Cat 4 + Access Level + Audit Trail)
 */
export function SameToolScopeDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 5A · SAME TOOL, DIFFERENT SCOPE"
            : "DIAGRAM 5A · ALAT SAMA, RUANG LINGKUP BERBEDA"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          USP &lt;1058&gt; vs. GAMP Cat 4
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 310"
          role="img"
          aria-label={
            isEn
              ? "Comparison diagram showing a standalone analytical balance qualified via IQ-OQ-PQ under USP 1058 versus a LIMS-integrated balance requiring Category 4 CSV controls"
              : "Diagram perbandingan timbangan standalone dengan jalur IQ-OQ-PQ USP 1058 dibandingkan timbangan terintegrasi LIMS dengan jalur CSV Kategori 4"
          }
          className="h-auto w-full"
        >
          {/* Top Shared Instrument Node */}
          <rect
            x="130"
            y="14"
            width="280"
            height="50"
            rx="12"
            fill="#181D24"
          />
          <text
            x="270"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "ANALYTICAL BALANCE" : "TIMBANGAN ANALITIK"}
          </text>
          <text
            x="270"
            y="53"
            textAnchor="middle"
            fill="#C5C9EE"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "Same Hardware · Different Intended Use" : "Alat Sama · Intended Use Berbeda"}
          </text>

          {/* Split Connectors */}
          <path d="M270 64 L270 86 L134 86 L134 106" fill="none" stroke="#0F766E" strokeWidth="2" />
          <path d="M270 86 L406 86 L406 106" fill="none" stroke="#4F56B8" strokeWidth="2" />
          <polygon points="134,110 129,102 139,102" fill="#0F766E" />
          <polygon points="406,110 401,102 411,102" fill="#4F56B8" />

          {/* Left Card: Standalone Path */}
          <g>
            <rect
              x="16"
              y="114"
              width="236"
              height="180"
              rx="14"
              fill="#F0FDFA"
              stroke="#0F766E"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <rect x="30" y="128" width="128" height="22" rx="6" fill="#CCFBF1" />
            <text
              x="94"
              y="142"
              textAnchor="middle"
              fill="#0F766E"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono), monospace"
            >
              STANDALONE
            </text>

            <text x="30" y="172" fill="#181D24" fontSize="13" fontWeight="700" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "IQ-OQ-PQ / USP <1058>" : "IQ-OQ-PQ / USP <1058>"}
            </text>
            <text x="30" y="191" fill="#4E5563" fontSize="10.5" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Manual logbook / direct printout" : "Pencatatan manual / printout langsung"}
            </text>

            {/* Step pills */}
            <rect x="30" y="206" width="208" height="32" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.3" />
            <text x="42" y="226" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
              IQ + OQ + PQ + {isEn ? "Calibration" : "Kalibrasi"}
            </text>

            <rect x="30" y="248" width="208" height="32" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.3" />
            <text x="42" y="268" fill="#0F766E" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "No heavy CSV lifecycle needed" : "Tanpa skema CSV kompleks"}
            </text>
          </g>

          {/* Right Card: Integrated with LIMS Path */}
          <g>
            <rect
              x="288"
              y="114"
              width="236"
              height="180"
              rx="14"
              fill="#F8F9FF"
              stroke="#4F56B8"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <rect x="302" y="128" width="164" height="22" rx="6" fill="#E9ECFA" />
            <text
              x="384"
              y="142"
              textAnchor="middle"
              fill="#4F56B8"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono), monospace"
            >
              {isEn ? "INTEGRATED TO LIMS" : "TERINTEGRASI LIMS"}
            </text>

            <text x="302" y="172" fill="#181D24" fontSize="13" fontWeight="700" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "CSV Category 4 Scope" : "Jalur CSV Kategori 4"}
            </text>
            <text x="302" y="191" fill="#4E5563" fontSize="10.5" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Direct electronic data flow to LIMS" : "Transfer data elektronik ke LIMS"}
            </text>

            <rect x="302" y="206" width="208" height="32" rx="8" fill="#FFFFFF" stroke="#4F56B8" strokeOpacity="0.3" />
            <text x="314" y="226" fill="#181D24" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
              Access Level + Audit Trail
            </text>

            <rect x="302" y="248" width="208" height="32" rx="8" fill="#FFFFFF" stroke="#4F56B8" strokeOpacity="0.3" />
            <text x="314" y="268" fill="#4F56B8" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Interface & Data Integrity Tests" : "Uji Interface & Integritas Data"}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * 5B: Risk Proportionality Scheme (GAMP Categories 1, 3, 4, 5)
 * Highlights "Critical Thinking First: Avoid Over-Validation"
 */
export function RiskProportionalityDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  const bars = [
    {
      x: 78,
      y: 162,
      h: 48,
      code: "CAT 1",
      label: isEn ? "Infra" : "Infra",
      fill: "#E5E7EB",
      stroke: "#6B7280",
      text: "#374151",
    },
    {
      x: 178,
      y: 132,
      h: 78,
      code: "CAT 3",
      label: isEn ? "Standard" : "Standar",
      fill: "#CCFBF1",
      stroke: "#0F766E",
      text: "#0F766E",
    },
    {
      x: 278,
      y: 94,
      h: 116,
      code: "CAT 4",
      label: isEn ? "Configured" : "Konfigurasi",
      fill: "#E9ECFA",
      stroke: "#4F56B8",
      text: "#4F56B8",
    },
    {
      x: 378,
      y: 56,
      h: 154,
      code: "CAT 5",
      label: isEn ? "Custom" : "Kustom",
      fill: "#FEF3C7",
      stroke: "#B45309",
      text: "#B45309",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 5B · RISK PROPORTIONALITY"
            : "DIAGRAM 5B · PROPORSIONALITAS RISIKO"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#0F766E]">
          GAMP 5 (2nd Edition)
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 286"
          role="img"
          aria-label={
            isEn
              ? "Risk proportionality bar chart across GAMP 5 Categories 1, 3, 4, and 5 emphasizing critical thinking first to avoid over-validation"
              : "Skema proporsionalitas risiko untuk GAMP 5 Kategori 1, 3, 4, dan 5 dengan penekanan Critical Thinking First untuk mencegah over-validation"
          }
          className="h-auto w-full"
        >
          {/* Banner Callout Top */}
          <rect x="64" y="10" width="444" height="30" rx="8" fill="#181D24" />
          <text
            x="286"
            y="29"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            CRITICAL THINKING FIRST: AVOID OVER-VALIDATION
          </text>

          {/* Axes */}
          <line x1="60" y1="52" x2="60" y2="210" stroke="#181D24" strokeOpacity="0.3" strokeWidth="1.5" />
          <line x1="60" y1="210" x2="508" y2="210" stroke="#181D24" strokeOpacity="0.3" strokeWidth="1.5" />

          {/* Y Axis Label */}
          <text
            x="22"
            y="132"
            textAnchor="middle"
            transform="rotate(-90 22 132)"
            fill="#4E5563"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "TESTING EFFORT" : "UPAYA PENGUJIAN"}
          </text>

          {/* Bars */}
          {bars.map((b) => (
            <g key={b.code}>
              <rect
                x={b.x}
                y={b.y}
                width="76"
                height={b.h}
                rx="8"
                fill={b.fill}
                stroke={b.stroke}
                strokeWidth="1.5"
              />
              <text
                x={b.x + 38}
                y={b.y + 22}
                textAnchor="middle"
                fill={b.text}
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono), monospace"
              >
                {b.code}
              </text>
              <text
                x={b.x + 38}
                y={b.y + 38}
                textAnchor="middle"
                fill="#181D24"
                fontSize="10"
                fontFamily="var(--font-sans), sans-serif"
              >
                {b.label}
              </text>
            </g>
          ))}

          {/* Trend Arrow */}
          <path
            d="M84 150 L446 48"
            fill="none"
            stroke="#4F56B8"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <polygon points="452,46 443,45 446,53" fill="#4F56B8" />

          {/* X Axis Label */}
          <text
            x="284"
            y="234"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn
              ? "INCREASING INTENDED-USE RISK & SYSTEM COMPLEXITY ->"
              : "PENINGKATAN RISIKO INTENDED USE & KOMPLEKSITAS SISTEM ->"}
          </text>

          {/* Footnote inside SVG */}
          <text
            x="284"
            y="264"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="10"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Low-impact custom scripts do not require a heavyweight V-Model"
              : "Kode kustom sederhana berdampak rendah tidak memerlukan V-Model yang berat"}
          </text>
        </svg>
      </div>
    </div>
  );
}
