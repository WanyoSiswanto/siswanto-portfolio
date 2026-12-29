"use client";

import type { ReactNode } from "react";
import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

const DIAGRAM_TOKENS = {
  ink: "#181D24",
  inkSub: "#4E5563",
  canvas: "#F5F3EF",
  canvasSubtle: "#EFECE6",
  tc: "#4F56B8",
  tcTint: "#E9ECFA",
  bi: "#0F766E",
  biTint: "#E6F7F5",
  biCardBg: "#F8FFFD",
  endotoxin: "#B45309",
  endotoxinTint: "#FEF3C7",
  endotoxinCardBg: "#FFFBF5",
  endotoxinZoneBg: "#FEF6EC",
  coldSpot: "#0369A1",
  coldSpotTint: "#F0F7FF",
  aseptic: "#15803D",
  asepticTint: "#F0FDF4",
  mono: "var(--font-mono), monospace",
  sans: "var(--font-sans), sans-serif",
} as const;

interface LegendItem {
  label: string;
  swatch:
    | { kind: "dot"; color: string }
    | { kind: "pill"; color: string; text: string }
    | { kind: "arrow"; color: string };
}

interface DiagramFrameProps {
  title: string;
  subtitle: string;
  legend: LegendItem[];
  note: string;
  children: ReactNode;
}

function DiagramFrame({
  title,
  subtitle,
  legend,
  note,
  children,
}: DiagramFrameProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white p-3 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.12)] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.07] pb-2.5">
        <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {title}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#4E5563]">
          {subtitle}
        </span>
      </div>

      {children}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#181D24]/[0.07] pt-3 text-[11.5px] text-[#4E5563]">
        {legend.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {item.swatch.kind === "dot" && (
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.swatch.color }}
              />
            )}
            {item.swatch.kind === "pill" && (
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center rounded px-1.5 py-0.5 font-mono text-[9.5px] leading-none font-medium text-white"
                style={{ backgroundColor: item.swatch.color }}
              >
                {item.swatch.text}
              </span>
            )}
            {item.swatch.kind === "arrow" && (
              <span
                aria-hidden="true"
                className="font-mono text-xs leading-none font-medium"
                style={{ color: item.swatch.color }}
              >
                ↓
              </span>
            )}
            <span>{item.label}</span>
          </span>
        ))}
      </div>

      <p className="mt-2 text-[11.5px] leading-relaxed text-[#4E5563]">
        {note}
      </p>
    </div>
  );
}

/**
 * 4A: Vertical tiered Autoclave TC & BI placement diagram
 * - Steam inlet + dashed steam jacket + drain condensate outlet
 * - 3 uniform baskets (100 mL, 250 mL, 500 mL) with scaled bottle silhouettes
 * - Staggered TC-01..TC-10 (#4F56B8) + BI markers (#0F766E)
 * - TC-11 Cold Spot Drain (#0369A1), TC-12 Control Sensor (#181D24) on aligned right rail
 */
export function AutoclaveDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";
  const t = DIAGRAM_TOKENS;

  return (
    <DiagramFrame
      title={
        isEn
          ? "DIAGRAM 4A · AUTOCLAVE CHAMBER"
          : "DIAGRAM 4A · CHAMBER AUTOCLAVE"
      }
      subtitle={isEn ? "Staggered TC + BI Map" : "Peta TC Staggered + BI"}
      legend={[
        {
          label: isEn ? "TC-01..10 (Staggered)" : "TC-01..10 (Staggered)",
          swatch: { kind: "dot", color: t.tc },
        },
        {
          label: isEn ? "Biological Indicator" : "Biological Indicator (BI)",
          swatch: { kind: "pill", color: t.bi, text: "BI" },
        },
        {
          label: isEn ? "TC-11 Drain (Cold Spot)" : "TC-11 Drain (Cold Spot)",
          swatch: { kind: "dot", color: t.coldSpot },
        },
        {
          label: isEn ? "TC-12 Control Ref." : "TC-12 Sensor Kontrol",
          swatch: { kind: "dot", color: t.ink },
        },
      ]}
      note={
        isEn
          ? "Non-aligned horizontal and vertical thermocouple placement prevents thermal shadowing and maps worst-case mass progression from 100 mL to 500 mL."
          : "Penempatan termokopel tidak segaris (staggered) mencegah efek bayangan termal dan memetakan gradasi massa muatan dari 100 mL hingga 500 mL."
      }
    >
      <svg
        viewBox="0 0 540 370"
        role="img"
        aria-label={
          isEn
            ? "Vertical tiered autoclave schematic showing steam inlet, jacket, three baskets with 100 mL, 250 mL, and 500 mL loads, staggered thermocouples TC-01 to TC-10, biological indicators, TC-11 drain cold spot, and TC-12 control probe"
            : "Skema autoclave vertikal bertingkat menampilkan saluran uap jenuh, jaket uap, tiga basket bermuatan 100 mL, 250 mL, dan 500 mL, termokopel staggered TC-01 hingga TC-10, Biological Indicator, titik dingin drain TC-11, dan sensor kontrol TC-12"
        }
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="autoclaveChamberGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F7F4" />
            <stop offset="100%" stopColor="#EFECE6" />
          </linearGradient>
        </defs>

        {/* Top Steam Inlet Label & Pipe */}
        <text
          x="186"
          y="14"
          textAnchor="middle"
          fill={t.inkSub}
          fontSize="11"
          fontFamily={t.mono}
          fontWeight="500"
        >
          {isEn ? "SATURATED STEAM · 121 °C" : "UAP JENUH · 121 °C"}
        </text>
        <path
          d="M172 22 L172 42 M200 22 L200 42"
          stroke={t.ink}
          strokeWidth="1.6"
        />
        <line
          x1="186"
          y1="23"
          x2="186"
          y2="37"
          stroke={t.tc}
          strokeWidth="1.6"
        />
        <polygon points="186,41 181.5,34 190.5,34" fill={t.tc} />

        {/* Outer Autoclave Vessel */}
        <rect
          x="24"
          y="42"
          width="324"
          height="278"
          rx="22"
          fill="url(#autoclaveChamberGrad)"
          stroke={t.ink}
          strokeWidth="1.75"
        />

        {/* Inner Dashed Steam Jacket */}
        <rect
          x="34"
          y="52"
          width="304"
          height="258"
          rx="15"
          fill="none"
          stroke={t.ink}
          strokeOpacity="0.2"
          strokeWidth="1.1"
          strokeDasharray="4 4"
        />

        {/* Basket 1 (Top - 100 mL) */}
        <g>
          <rect
            x="52"
            y="64"
            width="268"
            height="70"
            rx="10"
            fill="#FFFFFF"
            stroke={t.ink}
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          {/* Subtle 100 mL small bottle silhouettes */}
          {[74, 128, 182, 236, 286].map((bx) => (
            <g key={bx} opacity="0.11">
              <rect x={bx + 4} y="92" width="6" height="4" rx="1" fill={t.ink} />
              <rect x={bx} y="96" width="14" height="26" rx="3" fill={t.ink} />
            </g>
          ))}
          <text
            x="64"
            y="81"
            fill={t.ink}
            fontSize="11"
            fontWeight="600"
            fontFamily={t.sans}
          >
            {isEn ? "Basket 1 (Top)" : "Basket 1 (Atas)"}
          </text>
          <text
            x="308"
            y="81"
            textAnchor="end"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            100 mL
          </text>

          <circle cx="92" cy="102" r="6" fill={t.tc} />
          <text
            x="92"
            y="120"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-01
          </text>

          <circle cx="176" cy="95" r="6" fill={t.tc} />
          <text
            x="176"
            y="113"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-02
          </text>

          <rect x="196" y="86" width="28" height="18" rx="4" fill={t.bi} />
          <text
            x="210"
            y="99"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill="#FFFFFF"
            fontFamily={t.mono}
          >
            BI
          </text>

          <circle cx="276" cy="104" r="6" fill={t.tc} />
          <text
            x="276"
            y="122"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-03
          </text>
        </g>

        {/* Basket 2 (Middle - 250 mL) */}
        <g>
          <rect
            x="52"
            y="146"
            width="268"
            height="70"
            rx="10"
            fill="#FFFFFF"
            stroke={t.ink}
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          {/* Subtle 250 mL medium bottle silhouettes */}
          {[76, 142, 208, 272].map((bx) => (
            <g key={bx} opacity="0.11">
              <rect x={bx + 6} y="170" width="8" height="5" rx="1" fill={t.ink} />
              <rect x={bx} y="175" width="20" height="30" rx="4" fill={t.ink} />
            </g>
          ))}
          <text
            x="64"
            y="163"
            fill={t.ink}
            fontSize="11"
            fontWeight="600"
            fontFamily={t.sans}
          >
            {isEn ? "Basket 2 (Middle)" : "Basket 2 (Tengah)"}
          </text>
          <text
            x="308"
            y="163"
            textAnchor="end"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            250 mL
          </text>

          <circle cx="116" cy="184" r="6" fill={t.tc} />
          <text
            x="116"
            y="202"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-04
          </text>

          <rect x="136" y="175" width="28" height="18" rx="4" fill={t.bi} />
          <text
            x="150"
            y="188"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill="#FFFFFF"
            fontFamily={t.mono}
          >
            BI
          </text>

          <circle cx="216" cy="189" r="6" fill={t.tc} />
          <text
            x="216"
            y="207"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-05
          </text>

          <circle cx="290" cy="181" r="6" fill={t.tc} />
          <text
            x="290"
            y="199"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-06
          </text>
        </g>

        {/* Basket 3 (Bottom - 500 mL Worst-Case Volume) */}
        <g>
          <rect
            x="52"
            y="228"
            width="268"
            height="70"
            rx="10"
            fill={t.tcTint}
            fillOpacity="0.52"
            stroke={t.tc}
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          {/* Subtle 500 mL large flask silhouettes */}
          {[78, 172, 266].map((bx) => (
            <g key={bx} opacity="0.11">
              <rect x={bx + 8} y="250" width="10" height="6" rx="1.5" fill={t.tc} />
              <rect x={bx} y="256" width="26" height="33" rx="5" fill={t.tc} />
            </g>
          ))}
          <text
            x="64"
            y="245"
            fill={t.ink}
            fontSize="11"
            fontWeight="600"
            fontFamily={t.sans}
          >
            {isEn ? "Basket 3 (Bottom)" : "Basket 3 (Bawah)"}
          </text>
          <text
            x="308"
            y="245"
            textAnchor="end"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            500 mL
          </text>

          <circle cx="84" cy="266" r="6" fill={t.tc} />
          <text
            x="84"
            y="284"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-07
          </text>

          <circle cx="146" cy="271" r="6" fill={t.tc} />
          <text
            x="146"
            y="289"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-08
          </text>

          <rect x="166" y="262" width="28" height="18" rx="4" fill={t.bi} />
          <text
            x="180"
            y="275"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill="#FFFFFF"
            fontFamily={t.mono}
          >
            BI
          </text>

          <circle cx="234" cy="265" r="6" fill={t.tc} />
          <text
            x="234"
            y="283"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-09
          </text>

          <circle cx="294" cy="271" r="6" fill={t.tc} />
          <text
            x="294"
            y="289"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-10
          </text>
        </g>

        {/* Drain Port & TC-11 Cold Spot (Bottom Center) */}
        <g>
          <path
            d="M172 320 L172 346 L200 346 L200 320"
            fill={t.canvasSubtle}
            stroke={t.ink}
            strokeWidth="1.75"
          />
          <circle cx="186" cy="334" r="7" fill={t.coldSpot} />
          {/* Condensate Discharge Arrow */}
          <line
            x1="186"
            y1="348"
            x2="186"
            y2="361"
            stroke={t.coldSpot}
            strokeWidth="1.5"
          />
          <polygon points="186,366 181.5,359 190.5,359" fill={t.coldSpot} />
          {/* Leader Line to Right Callout Rail */}
          <line
            x1="193"
            y1="334"
            x2="374"
            y2="334"
            stroke={t.coldSpot}
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        </g>

        {/* Aligned Right Callout Rail (x=374, w=150, right edge=524) */}
        {/* Card 1: Load Progression Summary */}
        <g>
          <rect
            x="374"
            y="64"
            width="150"
            height="64"
            rx="10"
            fill={t.canvas}
            stroke={t.ink}
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <text
            x="386"
            y="83"
            fontSize="10.5"
            fontWeight="500"
            fill={t.tc}
            fontFamily={t.mono}
          >
            {isEn ? "LOAD PROFILE" : "PROFIL MUATAN"}
          </text>
          <text
            x="386"
            y="101"
            fontSize="12"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            100 → 500 mL
          </text>
          <text
            x="386"
            y="117"
            fontSize="10.5"
            fill={t.inkSub}
            fontFamily={t.sans}
          >
            {isEn ? "Worst-case mass" : "Massa worst-case"}
          </text>
        </g>

        {/* Card 2: TC-12 Control Sensor Reference */}
        <g>
          <circle cx="348" cy="181" r="6.5" fill={t.ink} />
          <line
            x1="354.5"
            y1="181"
            x2="374"
            y2="181"
            stroke={t.ink}
            strokeWidth="1.4"
          />
          <rect
            x="374"
            y="154"
            width="150"
            height="54"
            rx="10"
            fill="#F8F7F4"
            stroke={t.ink}
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <text
            x="386"
            y="174"
            fontSize="10.5"
            fontWeight="500"
            fill={t.ink}
            fontFamily={t.mono}
          >
            TC-12 · CONTROL
          </text>
          <text
            x="386"
            y="193"
            fontSize="10.5"
            fill={t.inkSub}
            fontFamily={t.sans}
          >
            {isEn ? "Control Probe Ref." : "Sensor Kontrol Alat"}
          </text>
        </g>

        {/* Card 3: TC-11 Drain Cold Spot */}
        <g>
          <rect
            x="374"
            y="307"
            width="150"
            height="54"
            rx="10"
            fill={t.coldSpotTint}
            stroke={t.coldSpot}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <text
            x="386"
            y="327"
            fontSize="10.5"
            fontWeight="500"
            fill={t.coldSpot}
            fontFamily={t.mono}
          >
            TC-11 · DRAIN
          </text>
          <text
            x="386"
            y="346"
            fontSize="10.5"
            fill={t.ink}
            fontFamily={t.sans}
          >
            {isEn ? "Cold Spot (Drain)" : "Titik Dingin (Drain)"}
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/**
 * 4B: Dry Heat Oven chamber cross-section & dual-pathway qualification schematic
 * - Top chamber cross-section: HEPA laminar hot-air flow, 2 trays with ampoules, 4 staggered TCs
 * - Left Pathway: Sterilization Mode (170–180 °C / 60 min + BI #0F766E)
 * - Right Pathway: Depyrogenation Mode (≥ 250 °C / 60 min + Endotoxin #B45309)
 */
export function DryHeatOvenDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";
  const t = DIAGRAM_TOKENS;

  return (
    <DiagramFrame
      title="DIAGRAM 4B · DRY HEAT OVEN"
      subtitle={isEn ? "Dual Qualification Pathways" : "Dua Jalur Kualifikasi"}
      legend={[
        {
          label: isEn ? "TC Thermal Mapping" : "Pemetaan Termal TC",
          swatch: { kind: "dot", color: t.tc },
        },
        {
          label: isEn ? "Biological Indicator (BI)" : "Biological Indicator (BI)",
          swatch: { kind: "pill", color: t.bi, text: "BI" },
        },
        {
          label: isEn ? "Endotoxin Indicator" : "Endotoxin Indicator",
          swatch: { kind: "pill", color: t.endotoxin, text: "ETX" },
        },
      ]}
      note={
        isEn
          ? "Each load configuration undergoes Empty Chamber Distribution, Loaded Chamber Distribution, and Heat Penetration mapping."
          : "Setiap konfigurasi menjalani Empty Chamber Distribution, Loaded Chamber Distribution, dan Heat Penetration."
      }
    >
      <svg
        viewBox="0 0 540 350"
        role="img"
        aria-label={
          isEn
            ? "Dry heat oven schematic with HEPA laminar chamber cross-section splitting into sterilization mode with biological indicators and depyrogenation mode with endotoxin indicators"
            : "Skema Dry Heat Oven dengan penampang chamber HEPA laminar yang terbagi menjadi Mode Sterilisasi dengan Biological Indicator dan Mode Depirogenasi dengan Endotoxin Indicator"
        }
        className="h-auto w-full"
      >
        {/* Top Compact Oven Chamber Cross-Section */}
        <g>
          <rect
            x="24"
            y="12"
            width="492"
            height="108"
            rx="14"
            fill={t.canvas}
            stroke={t.ink}
            strokeWidth="1.5"
          />

          {/* Left Title & Localized Workflow */}
          <text
            x="40"
            y="34"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            {isEn ? "CHAMBER CROSS-SECTION" : "PENAMPANG CHAMBER"}
          </text>
          <text
            x="40"
            y="55"
            fill={t.ink}
            fontSize="13.5"
            fontWeight="700"
            fontFamily={t.sans}
          >
            DRY HEAT OVEN
          </text>
          <text
            x="40"
            y="75"
            fill={t.inkSub}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            {isEn
              ? "Empty → Loaded → Penetration"
              : "Kosong → Bermuatan → Penetrasi"}
          </text>
          <text
            x="40"
            y="95"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn
              ? "HEPA recirculating hot-air chamber"
              : "Sirkulasi udara panas HEPA"}
          </text>

          {/* Right Mini-Schematic of Chamber Interior */}
          <rect
            x="252"
            y="24"
            width="248"
            height="84"
            rx="8"
            fill="#FFFFFF"
            stroke={t.ink}
            strokeOpacity="0.32"
            strokeWidth="1.3"
          />
          {/* Top HEPA Filter Bar */}
          <rect
            x="262"
            y="31"
            width="228"
            height="15"
            rx="3"
            fill={t.tcTint}
            stroke={t.tc}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="376"
            y="42"
            textAnchor="middle"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            HEPA LAMINAR AIRFLOW
          </text>

          {/* Downward Hot-Air Arrows */}
          {[298, 376, 454].map((ax) => (
            <g key={ax} opacity="0.65">
              <line
                x1={ax}
                y1="47"
                x2={ax}
                y2="56"
                stroke={t.tc}
                strokeWidth="1.2"
              />
              <polygon
                points={`${ax},59 ${ax - 3},54 ${ax + 3},54`}
                fill={t.tc}
              />
            </g>
          ))}

          {/* Tray 1 & Ampoule Silhouettes */}
          <line
            x1="264"
            y1="74"
            x2="488"
            y2="74"
            stroke={t.ink}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          {[274, 314, 336, 360, 392, 434, 466].map((vx) => (
            <rect
              key={`t1-${vx}`}
              x={vx}
              y="62"
              width="7"
              height="11"
              rx="1.5"
              fill={t.ink}
              opacity="0.16"
            />
          ))}

          {/* Tray 2 & Ampoule Silhouettes */}
          <line
            x1="264"
            y1="98"
            x2="488"
            y2="98"
            stroke={t.ink}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          {[278, 304, 356, 384, 412, 440, 474].map((vx) => (
            <rect
              key={`t2-${vx}`}
              x={vx}
              y="86"
              width="7"
              height="11"
              rx="1.5"
              fill={t.ink}
              opacity="0.16"
            />
          ))}

          {/* 4 Staggered TC Dots inside Chamber */}
          <circle cx="292" cy="67" r="4.5" fill={t.tc} />
          <circle cx="416" cy="67" r="4.5" fill={t.tc} />
          <circle cx="334" cy="91" r="4.5" fill={t.tc} />
          <circle cx="458" cy="91" r="4.5" fill={t.tc} />
        </g>

        {/* Split Connectors */}
        <line
          x1="270"
          y1="120"
          x2="270"
          y2="134"
          stroke={t.ink}
          strokeWidth="1.5"
        />
        <path
          d="M270 134 L142 134 L142 146"
          fill="none"
          stroke={t.bi}
          strokeWidth="1.75"
        />
        <path
          d="M270 134 L398 134 L398 146"
          fill="none"
          stroke={t.endotoxin}
          strokeWidth="1.75"
        />
        <polygon points="142,150 137,142 147,142" fill={t.bi} />
        <polygon points="398,150 393,142 403,142" fill={t.endotoxin} />

        {/* Left Card: Sterilization Mode */}
        <g>
          <rect
            x="24"
            y="152"
            width="236"
            height="186"
            rx="14"
            fill={t.biCardBg}
            stroke={t.bi}
            strokeOpacity="0.4"
            strokeWidth="1.4"
          />
          <rect x="40" y="166" width="156" height="22" rx="6" fill={t.biTint} />
          <text
            x="118"
            y="181"
            textAnchor="middle"
            fill={t.bi}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            {isEn ? "STERILIZATION MODE" : "MODE STERILISASI"}
          </text>

          <text
            x="40"
            y="214"
            fill={t.ink}
            fontSize="18"
            fontWeight="500"
            fontFamily={t.mono}
          >
            170–180 °C
          </text>
          <text
            x="40"
            y="232"
            fill={t.inkSub}
            fontSize="11"
            fontFamily={t.sans}
          >
            {isEn ? "Holding: 60 min" : "Waktu tahan: 60 menit"}
          </text>

          {/* BI Challenge Box */}
          <rect
            x="40"
            y="244"
            width="204"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke={t.bi}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <rect x="52" y="256" width="32" height="32" rx="8" fill={t.bi} />
          <text
            x="68"
            y="276"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="500"
            fontFamily={t.mono}
          >
            BI
          </text>
          <text
            x="94"
            y="269"
            fill={t.ink}
            fontSize="11"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Biological Indicator
          </text>
          <text
            x="94"
            y="285"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Dry-heat spores" : "Spora panas kering"}
          </text>

          <text
            x="40"
            y="322"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn
              ? "Target: Sterile glassware/ampoules"
              : "Target: Wadah & ampul steril"}
          </text>
        </g>

        {/* Right Card: Depyrogenation Mode */}
        <g>
          <rect
            x="280"
            y="152"
            width="236"
            height="186"
            rx="14"
            fill={t.endotoxinCardBg}
            stroke={t.endotoxin}
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <rect
            x="296"
            y="166"
            width="164"
            height="22"
            rx="6"
            fill={t.endotoxinTint}
          />
          <text
            x="378"
            y="181"
            textAnchor="middle"
            fill={t.endotoxin}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            {isEn ? "DEPYROGENATION MODE" : "MODE DEPIROGENASI"}
          </text>

          <text
            x="296"
            y="214"
            fill={t.ink}
            fontSize="18"
            fontWeight="500"
            fontFamily={t.mono}
          >
            ≥ 250 °C
          </text>
          <text
            x="296"
            y="232"
            fill={t.inkSub}
            fontSize="11"
            fontFamily={t.sans}
          >
            {isEn ? "Holding: 60 min" : "Waktu tahan: 60 menit"}
          </text>

          {/* Endotoxin Vial Box */}
          <rect
            x="296"
            y="244"
            width="204"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke={t.endotoxin}
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <rect
            x="308"
            y="256"
            width="32"
            height="32"
            rx="8"
            fill={t.endotoxin}
          />
          <path
            d="M320 262 H328 V266 L331 271 V281 C331 282.5 329.5 283 328 283 H320 C318.5 283 317 282.5 317 281 V271 L320 266 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <line
            x1="319"
            y1="276"
            x2="329"
            y2="276"
            stroke="#FDE68A"
            strokeWidth="1.5"
          />

          <text
            x="350"
            y="269"
            fill={t.ink}
            fontSize="11"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Endotoxin Indicator
          </text>
          <text
            x="350"
            y="285"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Pyrogen reduction" : "Reduksi pirogen"}
          </text>

          <text
            x="296"
            y="322"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn
              ? "Target: Pyrogen-free ampoules"
              : "Target: Ampul bebas pirogen"}
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/**
 * 4C: Continuous Depyrogenation Tunnel horizontal flow diagram
 * - Aligned STAGE 01..STAGE 04 zones with consistent baselines
 * - Integrated mesh conveyor belt carrying ampoules, travelling TCs, and ETX sample carrier
 * - Thermal profile curve showing Ambient -> ~300 °C plateau -> < 40 °C Grade A
 */
export function DepyrogenationTunnelDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";
  const t = DIAGRAM_TOKENS;

  return (
    <DiagramFrame
      title="DIAGRAM 4C · DEPYROGENATION TUNNEL"
      subtitle={isEn ? "Inline Continuous Flow" : "Alur Kontinu Inline"}
      legend={[
        {
          label: isEn
            ? "Travelling TC (Belt Width & Length)"
            : "Termokopel Berjalan (Lebar & Panjang Sabuk)",
          swatch: { kind: "dot", color: t.tc },
        },
        {
          label: isEn
            ? "Endotoxin Indicator Samples"
            : "Sampel Endotoxin Indicator",
          swatch: { kind: "pill", color: t.endotoxin, text: "ETX" },
        },
        {
          label: isEn ? "HEPA Laminar Flow" : "Aliran Laminar HEPA",
          swatch: { kind: "arrow", color: t.tc },
        },
      ]}
      note={
        isEn
          ? "Continuous mesh conveyor synchronizes belt speed with residence time (~10 min at ~300 °C) before HEPA cooling into Grade A filling."
          : "Conveyor kontinu menyelaraskan kecepatan sabuk (belt speed) dengan waktu tinggal (~10 menit pada ~300 °C) sebelum pendinginan HEPA menuju area Grade A."
      }
    >
      <svg
        viewBox="0 0 540 300"
        role="img"
        aria-label={
          isEn
            ? "Horizontal inline depyrogenation tunnel schematic from Stage 01 washing station through Stage 02 300 degree heating zone and Stage 03 HEPA cooling zone to Stage 04 Grade A aseptic area, with integrated conveyor belt and temperature profile curve"
            : "Skema alur horizontal Depyrogenation Tunnel dari Stage 01 Washing Station menuju Stage 02 Heating Zone 300 derajat, Stage 03 Cooling Zone HEPA, hingga Stage 04 Aseptic Area Grade A, lengkap dengan conveyor terintegrasi dan kurva profil suhu"
        }
        className="h-auto w-full"
      >
        {/* Zone 1: STAGE 01 Washing Station */}
        <g>
          <rect
            x="16"
            y="22"
            width="102"
            height="152"
            rx="12"
            fill={t.canvas}
            stroke={t.ink}
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          <text
            x="67"
            y="43"
            textAnchor="middle"
            fill={t.inkSub}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            STAGE 01
          </text>
          <text
            x="67"
            y="72"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Washing
          </text>
          <text
            x="67"
            y="88"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Station
          </text>
          <text
            x="67"
            y="118"
            textAnchor="middle"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Inline Wash" : "Cuci Inline"}
          </text>
          <text
            x="67"
            y="134"
            textAnchor="middle"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Ampoules" : "Ampul"}
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <line
          x1="118"
          y1="96"
          x2="130"
          y2="96"
          stroke={t.ink}
          strokeWidth="1.6"
        />
        <polygon points="134,96 128,91.5 128,100.5" fill={t.ink} />

        {/* Zone 2: STAGE 02 Heating / Depyrogenation (Highlighted) */}
        <g>
          <rect
            x="134"
            y="16"
            width="166"
            height="158"
            rx="14"
            fill={t.endotoxinZoneBg}
            stroke={t.endotoxin}
            strokeWidth="1.75"
          />
          <rect
            x="154"
            y="27"
            width="126"
            height="22"
            rx="6"
            fill={t.endotoxinTint}
          />
          <text
            x="217"
            y="42"
            textAnchor="middle"
            fill={t.endotoxin}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            STAGE 02 · HEAT
          </text>
          <text
            x="217"
            y="72"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            {isEn ? "Depyrogenation" : "Depirogenasi"}
          </text>
          <text
            x="217"
            y="100"
            textAnchor="middle"
            fill={t.endotoxin}
            fontSize="18"
            fontWeight="500"
            fontFamily={t.mono}
          >
            ~300 °C
          </text>
          <text
            x="217"
            y="119"
            textAnchor="middle"
            fill={t.ink}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            {isEn ? "~10 min exposure" : "~10 mnt paparan"}
          </text>

          {/* Subtle downward hot-air laminar arrows inside Stage 02 */}
          {[168, 217, 266].map((ax) => (
            <g key={`heat-${ax}`} opacity="0.55">
              <line
                x1={ax}
                y1="130"
                x2={ax}
                y2="145"
                stroke={t.endotoxin}
                strokeWidth="1.3"
              />
              <polygon
                points={`${ax},149 ${ax - 3.2},143 ${ax + 3.2},143`}
                fill={t.endotoxin}
              />
            </g>
          ))}
        </g>

        {/* Arrow 2 -> 3 */}
        <line
          x1="300"
          y1="96"
          x2="312"
          y2="96"
          stroke={t.ink}
          strokeWidth="1.6"
        />
        <polygon points="316,96 310,91.5 310,100.5" fill={t.ink} />

        {/* Zone 3: STAGE 03 Cooling Zone */}
        <g>
          <rect
            x="316"
            y="22"
            width="104"
            height="152"
            rx="12"
            fill="#F5F6FC"
            stroke={t.tc}
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <text
            x="368"
            y="43"
            textAnchor="middle"
            fill={t.tc}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            STAGE 03
          </text>
          <text
            x="368"
            y="72"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Cooling
          </text>
          <text
            x="368"
            y="88"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Zone
          </text>
          <text
            x="368"
            y="118"
            textAnchor="middle"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "HEPA Cooling" : "Pendingin HEPA"}
          </text>

          {/* Subtle downward HEPA cooling arrows */}
          {[344, 368, 392].map((ax) => (
            <g key={`cool-${ax}`} opacity="0.65">
              <line
                x1={ax}
                y1="130"
                x2={ax}
                y2="145"
                stroke={t.tc}
                strokeWidth="1.3"
              />
              <polygon
                points={`${ax},149 ${ax - 3},143 ${ax + 3},143`}
                fill={t.tc}
              />
            </g>
          ))}
        </g>

        {/* Arrow 3 -> 4 */}
        <line
          x1="420"
          y1="96"
          x2="432"
          y2="96"
          stroke={t.ink}
          strokeWidth="1.6"
        />
        <polygon points="436,96 430,91.5 430,100.5" fill={t.ink} />

        {/* Zone 4: STAGE 04 Aseptic Area (Grade A) */}
        <g>
          <rect
            x="436"
            y="22"
            width="88"
            height="152"
            rx="12"
            fill={t.asepticTint}
            stroke={t.aseptic}
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
          <text
            x="480"
            y="43"
            textAnchor="middle"
            fill={t.aseptic}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            STAGE 04
          </text>
          <text
            x="480"
            y="72"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Aseptic
          </text>
          <text
            x="480"
            y="88"
            textAnchor="middle"
            fill={t.ink}
            fontSize="12"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Area
          </text>
          <text
            x="480"
            y="118"
            textAnchor="middle"
            fill={t.aseptic}
            fontSize="10.5"
            fontWeight="600"
            fontFamily={t.sans}
          >
            Grade A
          </text>
          <text
            x="480"
            y="134"
            textAnchor="middle"
            fill={t.aseptic}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Filling" : "Isi Aseptik"}
          </text>
        </g>

        {/* Integrated Continuous Conveyor Belt (Directly Below Zones) */}
        <g>
          {/* Ampoule silhouettes moving left-to-right on top of belt */}
          {[40, 62, 84, 152, 246, 276, 340, 366, 392, 460, 482, 502].map(
            (ax) => (
              <rect
                key={`amp-${ax}`}
                x={ax}
                y="177"
                width="7"
                height="11"
                rx="1.5"
                fill={t.ink}
                opacity="0.22"
              />
            )
          )}

          {/* 3 Travelling TC Probes visibly riding on the belt */}
          {[174, 260, 354].map((tx) => (
            <g key={`ttc-${tx}`}>
              <circle cx={tx} cy="182" r="5.5" fill={t.tc} />
              <line
                x1={tx}
                y1="176"
                x2={tx}
                y2="167"
                stroke={t.tc}
                strokeWidth="1.2"
              />
              <text
                x={tx}
                y="164"
                textAnchor="middle"
                fill={t.tc}
                fontSize="10.5"
                fontWeight="500"
                fontFamily={t.mono}
              >
                TC
              </text>
            </g>
          ))}

          {/* Endotoxin Indicator Carrier Badge riding through Stage 02 */}
          <rect
            x="198"
            y="164"
            width="38"
            height="18"
            rx="4"
            fill={t.endotoxin}
          />
          <text
            x="217"
            y="177"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            ETX
          </text>

          {/* Mesh Conveyor Belt Track */}
          <rect
            x="16"
            y="188"
            width="508"
            height="24"
            rx="12"
            fill={t.ink}
          />
          <line
            x1="36"
            y1="200"
            x2="504"
            y2="200"
            stroke="#9CA3AF"
            strokeWidth="1.4"
            strokeDasharray="7 5"
          />
          {/* Directional chevrons along belt */}
          {[108, 217, 326, 434].map((cx) => (
            <polygon
              key={`chev-${cx}`}
              points={`${cx + 5},200 ${cx - 2},195.5 ${cx - 2},204.5`}
              fill="#FFFFFF"
            />
          ))}
        </g>

        {/* Subtle Thermal Profile Indicator Curve */}
        <g>
          <text
            x="16"
            y="244"
            fill={t.inkSub}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            TEMP
          </text>
          {/* Baseline Axis */}
          <line
            x1="56"
            y1="274"
            x2="522"
            y2="274"
            stroke={t.ink}
            strokeOpacity="0.16"
            strokeWidth="1.1"
          />
          {/* Shaded area under heating plateau */}
          <path
            d="M118 274 C128 274, 134 242, 146 242 L288 242 C300 242, 308 268, 324 268 L324 274 Z"
            fill={t.endotoxin}
            fillOpacity="0.1"
          />
          {/* Temperature Profile Curve */}
          <path
            d="M58 271 L118 271 C128 271, 134 242, 146 242 L288 242 C300 242, 310 264, 344 268 L420 270 L520 271"
            fill="none"
            stroke={t.endotoxin}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Plateau label */}
          <text
            x="217"
            y="234"
            textAnchor="middle"
            fill={t.endotoxin}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            ~300 °C Plateau
          </text>
          {/* Ambient & Grade A endpoint labels */}
          <text
            x="84"
            y="290"
            textAnchor="middle"
            fill={t.inkSub}
            fontSize="10.5"
            fontFamily={t.sans}
          >
            {isEn ? "Ambient" : "Suhu Ruang"}
          </text>
          <text
            x="480"
            y="290"
            textAnchor="middle"
            fill={t.aseptic}
            fontSize="10.5"
            fontWeight="500"
            fontFamily={t.mono}
          >
            &lt; 40 °C
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}
