"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * Clean architectural data flow diagram for CQ Enterprise:
 * Master Data -> Annual Program -> Execution Realization -> Approval & E-Sign -> Dashboard KPI & Auto RIV
 * Backed by continuous RBAC + Audit Trail (ALCOA+ / 21 CFR Part 11 design principles)
 */
export function CqArchitectureDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  const stages = [
    {
      x: 16,
      w: 112,
      code: "01",
      title: "Master Data",
      sub: isEn ? "Assets & Specs" : "Aset & Spesifikasi",
      fill: "#F8F7F4",
      stroke: "#181D24",
    },
    {
      x: 146,
      w: 118,
      code: "02",
      title: isEn ? "Annual Plan" : "Program Tahunan",
      sub: isEn ? "Cal · Qual · Val" : "Kal · Kual · Val",
      fill: "#E9ECFA",
      stroke: "#4F56B8",
    },
    {
      x: 282,
      w: 116,
      code: "03",
      title: isEn ? "Realization" : "Realisasi",
      sub: isEn ? "Execution & Logs" : "Eksekusi & Status",
      fill: "#F0FDFA",
      stroke: "#0F766E",
    },
    {
      x: 416,
      w: 108,
      code: "04",
      title: "Approval",
      sub: isEn ? "E-Sign Workflow" : "Tanda Tangan Dig.",
      fill: "#FFFBEB",
      stroke: "#B45309",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "SYSTEM FLOW · CQ ENTERPRISE ARCHITECTURE"
            : "ALUR SISTEM · ARSITEKTUR CQ ENTERPRISE"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          RBAC · Audit Trail · Auto RIV
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 272"
          role="img"
          aria-label={
            isEn
              ? "CQ Enterprise system flow diagram connecting Master Data, Annual Plan, Execution Realization, Approval and E-Signature to KPI Dashboard and Auto-Generated VMP/RIV backed by RBAC and Audit Trail"
              : "Diagram alur sistem CQ Enterprise menghubungkan Master Data, Program Tahunan, Realisasi, Approval dan Tanda Tangan Elektronik ke Dashboard KPI serta RIV otomatis dengan dukungan RBAC dan Audit Trail"
          }
          className="h-auto w-full"
        >
          {/* Top Governance Bar: RBAC + Audit Trail */}
          <rect
            x="16"
            y="12"
            width="508"
            height="32"
            rx="8"
            fill="#181D24"
          />
          <text
            x="270"
            y="31.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.2"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn
              ? "GOVERNANCE: RBAC · AUDIT TRAIL · E-SIGN (21 CFR PART 11 & GAMP 5)"
              : "KONTROL: RBAC · AUDIT TRAIL · E-SIGN (PRINSIP 21 CFR PART 11 & GAMP 5)"}
          </text>

          {/* Dashed connectors from governance bar down to stages */}
          {[72, 205, 340, 470].map((cx) => (
            <line
              key={cx}
              x1={cx}
              y1="44"
              x2={cx}
              y2="66"
              stroke="#4F56B8"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
          ))}

          {/* Main 4 Workflow Stages */}
          {stages.map((st, idx) => (
            <g key={st.code}>
              <rect
                x={st.x}
                y="68"
                width={st.w}
                height="72"
                rx="11"
                fill={st.fill}
                stroke={st.stroke}
                strokeOpacity={idx === 0 ? 0.28 : 0.65}
                strokeWidth="1.5"
              />
              <text
                x={st.x + st.w / 2}
                y="88"
                textAnchor="middle"
                fill={idx === 0 ? "#4E5563" : st.stroke}
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono), monospace"
              >
                STAGE {st.code}
              </text>
              <text
                x={st.x + st.w / 2}
                y="108"
                textAnchor="middle"
                fill="#181D24"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-sans), sans-serif"
              >
                {st.title}
              </text>
              <text
                x={st.x + st.w / 2}
                y="126"
                textAnchor="middle"
                fill="#4E5563"
                fontSize="9.5"
                fontFamily="var(--font-sans), sans-serif"
              >
                {st.sub}
              </text>

              {/* Forward arrow */}
              {idx < stages.length - 1 && (
                <g>
                  <line
                    x1={st.x + st.w + 2}
                    y1="104"
                    x2={stages[idx + 1].x - 5}
                    y2="104"
                    stroke="#181D24"
                    strokeOpacity="0.65"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points={`${stages[idx + 1].x - 1},104 ${stages[idx + 1].x - 7},100 ${stages[idx + 1].x - 7},108`}
                    fill="#181D24"
                    fillOpacity="0.7"
                  />
                </g>
              )}
            </g>
          ))}

          {/* Output connectors down to Dashboard KPI & Auto RIV */}
          <path d="M340 140 L340 166 L142 166 L142 184" fill="none" stroke="#4F56B8" strokeWidth="1.8" />
          <polygon points="142,188 137,180 147,180" fill="#4F56B8" />

          <path d="M470 140 L470 166 L398 166 L398 184" fill="none" stroke="#0F766E" strokeWidth="1.8" />
          <polygon points="398,188 393,180 403,180" fill="#0F766E" />

          {/* Output 1: Dashboard KPI */}
          <rect
            x="24"
            y="192"
            width="236"
            height="64"
            rx="12"
            fill="#F8F9FF"
            stroke="#4F56B8"
            strokeWidth="1.5"
          />
          <text
            x="142"
            y="214"
            textAnchor="middle"
            fill="#4F56B8"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            OUTPUT 01 · REAL-TIME KPI
          </text>
          <text
            x="142"
            y="234"
            textAnchor="middle"
            fill="#181D24"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Compliance & Due-Date Dashboard" : "Dashboard KPI & Status Tenggat"}
          </text>

          {/* Output 2: Auto-Generated RIV */}
          <rect
            x="280"
            y="192"
            width="236"
            height="64"
            rx="12"
            fill="#F0FDFA"
            stroke="#0F766E"
            strokeWidth="1.5"
          />
          <text
            x="398"
            y="214"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            OUTPUT 02 · AUTO-GENERATED VMP
          </text>
          <text
            x="398"
            y="234"
            textAnchor="middle"
            fill="#181D24"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Validation Master Plan (RIV) Draft" : "Draf Rencana Induk Validasi (RIV)"}
          </text>
        </svg>
      </div>
    </div>
  );
}
