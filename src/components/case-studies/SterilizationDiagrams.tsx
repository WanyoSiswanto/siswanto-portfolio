"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * 4A: Vertical tiered Autoclave TC & BI placement diagram
 * - Basket 1 (Top): 100 mL
 * - Basket 2 (Middle): 250 mL
 * - Basket 3 (Bottom): 500 mL
 * - Staggered (non-aligned) TC-01..TC-10 points + BI markers
 * - TC-11 at Drain Chamber, TC-12 at Equipment Control Sensor
 */
export function AutoclaveDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white p-4 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.12)] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.07] pb-2.5">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn ? "DIAGRAM 4A · AUTOCLAVE CHAMBER" : "DIAGRAM 4A · CHAMBER AUTOCLAVE"}
        </span>
        <span className="font-mono text-[10px] text-[#747B8A]">
          {isEn ? "Staggered TC + BI Map" : "Peta TC Staggered + BI"}
        </span>
      </div>

      <svg
        viewBox="0 0 520 390"
        role="img"
        aria-label={
          isEn
            ? "Vertical tiered autoclave thermocouple and biological indicator placement diagram"
            : "Diagram penempatan termokopel staggered dan Biological Indicator pada autoclave vertikal bertingkat"
        }
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="chamberGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F7F4" />
            <stop offset="100%" stopColor="#EFECE5" />
          </linearGradient>
        </defs>

        {/* Outer Autoclave Vessel */}
        <rect
          x="52"
          y="22"
          width="316"
          height="304"
          rx="26"
          fill="url(#chamberGrad)"
          stroke="#181D24"
          strokeWidth="2"
        />
        {/* Inner Jacket Line */}
        <rect
          x="62"
          y="32"
          width="296"
          height="284"
          rx="18"
          fill="none"
          stroke="#181D24"
          strokeOpacity="0.16"
          strokeDasharray="4 4"
        />

        {/* Top Steam Inlet label */}
        <text
          x="210"
          y="14"
          textAnchor="middle"
          fill="#4E5563"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
          fontWeight="600"
        >
          {isEn ? "SATURATED STEAM · 121 °C" : "UAP JENUH · 121 °C"}
        </text>

        {/* Basket 1 (Top - 100 mL) */}
        <g>
          <rect
            x="84"
            y="50"
            width="252"
            height="68"
            rx="10"
            fill="#FFFFFF"
            stroke="#181D24"
            strokeOpacity="0.2"
          />
          <text
            x="96"
            y="67"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Basket 1 (Top)" : "Basket 1 (Atas)"}
          </text>
          <text
            x="324"
            y="67"
            textAnchor="end"
            fill="#4F56B8"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            100 mL
          </text>
          {/* Staggered TC points in Basket 1 */}
          <circle cx="118" cy="92" r="6" fill="#4F56B8" />
          <text x="118" y="109" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-01</text>

          <circle cx="204" cy="84" r="6" fill="#4F56B8" />
          <text x="204" y="102" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-02</text>

          <circle cx="294" cy="95" r="6" fill="#4F56B8" />
          <text x="294" y="112" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-03</text>

          {/* BI Badge */}
          <rect x="218" y="75" width="24" height="16" rx="4" fill="#D97706" />
          <text x="230" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-mono), monospace">BI</text>
        </g>

        {/* Basket 2 (Middle - 250 mL) */}
        <g>
          <rect
            x="84"
            y="132"
            width="252"
            height="70"
            rx="10"
            fill="#FFFFFF"
            stroke="#181D24"
            strokeOpacity="0.2"
          />
          <text
            x="96"
            y="149"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Basket 2 (Middle)" : "Basket 2 (Tengah)"}
          </text>
          <text
            x="324"
            y="149"
            textAnchor="end"
            fill="#4F56B8"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            250 mL
          </text>
          {/* Staggered horizontally offset from Basket 1 */}
          <circle cx="148" cy="172" r="6" fill="#4F56B8" />
          <text x="148" y="190" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-04</text>

          <circle cx="236" cy="179" r="6" fill="#4F56B8" />
          <text x="236" y="196" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-05</text>

          <circle cx="308" cy="168" r="6" fill="#4F56B8" />
          <text x="308" y="186" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-06</text>

          {/* BI Badge */}
          <rect x="160" y="163" width="24" height="16" rx="4" fill="#D97706" />
          <text x="172" y="174" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-mono), monospace">BI</text>
        </g>

        {/* Basket 3 (Bottom - 500 mL Worst-Case Volume) */}
        <g>
          <rect
            x="84"
            y="216"
            width="252"
            height="74"
            rx="10"
            fill="#E9ECFA"
            fillOpacity="0.55"
            stroke="#4F56B8"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <text
            x="96"
            y="233"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Basket 3 (Bottom)" : "Basket 3 (Bawah)"}
          </text>
          <text
            x="324"
            y="233"
            textAnchor="end"
            fill="#4F56B8"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            500 mL
          </text>
          {/* Staggered TC points in Basket 3 */}
          <circle cx="114" cy="256" r="6" fill="#4F56B8" />
          <text x="114" y="274" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-07</text>

          <circle cx="192" cy="264" r="6" fill="#4F56B8" />
          <text x="192" y="281" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-08</text>

          <circle cx="268" cy="254" r="6" fill="#4F56B8" />
          <text x="268" y="272" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-09</text>

          <circle cx="316" cy="266" r="6" fill="#4F56B8" />
          <text x="316" y="282" textAnchor="middle" fontSize="9" fill="#181D24" fontFamily="var(--font-mono), monospace">TC-10</text>

          {/* BI Cold-Spot Badge */}
          <rect x="204" y="254" width="24" height="16" rx="4" fill="#D97706" />
          <text x="216" y="265" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-mono), monospace">BI</text>
        </g>

        {/* TC-11 Drain Chamber (Bottom Center Cold Spot) */}
        <g>
          <path d="M196 326 L196 346 L224 346 L224 326" fill="#EFECE5" stroke="#181D24" strokeWidth="1.8" />
          <circle cx="210" cy="336" r="7" fill="#0F766E" />
          <line x1="217" y1="336" x2="380" y2="336" stroke="#0F766E" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="382" y="318" width="128" height="36" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeOpacity="0.45" />
          <text x="392" y="333" fontSize="10" fontWeight="700" fill="#0F766E" fontFamily="var(--font-mono), monospace">
            TC-11 · DRAIN
          </text>
          <text x="392" y="346" fontSize="9.5" fill="#181D24" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Drain Chamber (Cold Spot)" : "Drain Chamber (Cold Spot)"}
          </text>
        </g>

        {/* TC-12 Equipment Control Sensor (Right Wall) */}
        <g>
          <circle cx="362" cy="168" r="7" fill="#181D24" />
          <line x1="369" y1="168" x2="386" y2="168" stroke="#181D24" strokeWidth="1.4" />
          <rect x="386" y="146" width="124" height="44" rx="8" fill="#F8F7F4" stroke="#181D24" strokeOpacity="0.25" />
          <text x="396" y="163" fontSize="10" fontWeight="700" fill="#181D24" fontFamily="var(--font-mono), monospace">
            TC-12 · SENSOR
          </text>
          <text x="396" y="178" fontSize="9.5" fill="#4E5563" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Control Probe Ref." : "Sensor Kontrol Alat"}
          </text>
        </g>

        {/* Legend Box (Top Right) */}
        <g>
          <rect x="386" y="48" width="124" height="78" rx="10" fill="#F8F7F4" stroke="#181D24" strokeOpacity="0.12" />
          <text x="396" y="65" fontSize="9.5" fontWeight="700" fill="#747B8A" fontFamily="var(--font-mono), monospace">
            {isEn ? "LEGEND" : "LEGENDA"}
          </text>
          <circle cx="402" cy="82" r="5" fill="#4F56B8" />
          <text x="414" y="85" fontSize="9.5" fill="#181D24" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Staggered TC" : "TC Staggered"}
          </text>
          <rect x="395" y="96" width="18" height="12" rx="3" fill="#D97706" />
          <text x="404" y="105" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-mono), monospace">BI</text>
          <text x="418" y="105" fontSize="9.5" fill="#181D24" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Bio. Indicator" : "Indikator BI"}
          </text>
        </g>

        {/* Bottom Note */}
        <text
          x="210"
          y="376"
          textAnchor="middle"
          fill="#747B8A"
          fontSize="9.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          {isEn
            ? "Non-aligned vertical/horizontal sensor layout prevents shadow bias"
            : "Penempatan titik sensor tidak segaris (staggered) untuk cakupan ruang merata"}
        </text>
      </svg>
    </div>
  );
}

/**
 * 4B: Dry Heat Oven dual-pathway qualification schematic
 * - Left Pathway: Sterilization Mode (170–180 °C / 60 min + BI icon)
 * - Right Pathway: Depyrogenation Mode (≥ 250 °C / 60 min + Endotoxin vial icon)
 */
export function DryHeatOvenDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white p-4 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.12)] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.07] pb-2.5">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn ? "DIAGRAM 4B · DRY HEAT OVEN" : "DIAGRAM 4B · DRY HEAT OVEN"}
        </span>
        <span className="font-mono text-[10px] text-[#747B8A]">
          {isEn ? "Dual Qualification Pathways" : "Dua Jalur Pengujian"}
        </span>
      </div>

      <svg
        viewBox="0 0 520 350"
        role="img"
        aria-label={
          isEn
            ? "Dry heat oven schematic comparing sterilization mode with BI and depyrogenation mode with endotoxin vials"
            : "Diagram skema Dry Heat Oven memisahkan Mode Sterilisasi dengan BI dan Mode Depirogenasi dengan vial Endotoksin"
        }
        className="h-auto w-full"
      >
        {/* Top Unit Box */}
        <rect
          x="130"
          y="16"
          width="260"
          height="52"
          rx="12"
          fill="#181D24"
        />
        <text
          x="260"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          DRY HEAT OVEN CHAMBER
        </text>
        <text
          x="260"
          y="56"
          textAnchor="middle"
          fill="#C5C9EE"
          fontSize="9.5"
          fontFamily="var(--font-mono), monospace"
        >
          {isEn
            ? "Empty → Loaded → Heat Penetration"
            : "Empty → Loaded → Heat Penetration"}
        </text>

        {/* Split Connectors */}
        <path
          d="M260 68 L260 92 L134 92 L134 114"
          fill="none"
          stroke="#4F56B8"
          strokeWidth="2"
        />
        <path
          d="M260 92 L386 92 L386 114"
          fill="none"
          stroke="#B45309"
          strokeWidth="2"
        />
        <polygon points="134,118 129,110 139,110" fill="#4F56B8" />
        <polygon points="386,118 381,110 391,110" fill="#B45309" />

        {/* Left Card: Sterilization Mode */}
        <g>
          <rect
            x="22"
            y="120"
            width="224"
            height="194"
            rx="14"
            fill="#F8F9FF"
            stroke="#4F56B8"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <rect x="36" y="134" width="128" height="22" rx="6" fill="#E9ECFA" />
          <text
            x="100"
            y="148"
            textAnchor="middle"
            fill="#4F56B8"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "STERILIZATION MODE" : "MODE STERILISASI"}
          </text>

          <text
            x="36"
            y="182"
            fill="#181D24"
            fontSize="18"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            170–180 °C
          </text>
          <text
            x="36"
            y="198"
            fill="#4E5563"
            fontSize="10.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Holding time: ~60 minutes" : "Waktu tahan: ~60 menit"}
          </text>

          {/* BI Challenge Box */}
          <rect
            x="36"
            y="214"
            width="196"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke="#4F56B8"
            strokeOpacity="0.25"
          />
          {/* BI Strip Icon */}
          <rect x="48" y="226" width="32" height="32" rx="8" fill="#4F56B8" />
          <text
            x="64"
            y="246"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            BI
          </text>
          <text
            x="90"
            y="239"
            fill="#181D24"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Biological Indicator
          </text>
          <text
            x="90"
            y="254"
            fill="#747B8A"
            fontSize="9.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Dry-heat spore challenge" : "Tantangan spora panas kering"}
          </text>

          <text
            x="36"
            y="296"
            fill="#4E5563"
            fontSize="9.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Target: Sterile load (glassware/ampoules)"
              : "Target: Muatan steril (wadah/ampul)"}
          </text>
        </g>

        {/* Right Card: Depyrogenation Mode */}
        <g>
          <rect
            x="274"
            y="120"
            width="224"
            height="194"
            rx="14"
            fill="#FFFBF5"
            stroke="#B45309"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect x="288" y="134" width="144" height="22" rx="6" fill="#FEF3C7" />
          <text
            x="360"
            y="148"
            textAnchor="middle"
            fill="#B45309"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "DEPYROGENATION MODE" : "MODE DEPIROGENASI"}
          </text>

          <text
            x="288"
            y="182"
            fill="#181D24"
            fontSize="18"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            ≥ 250 °C
          </text>
          <text
            x="288"
            y="198"
            fill="#4E5563"
            fontSize="10.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Holding time: ~60 minutes" : "Waktu tahan: ~60 menit"}
          </text>

          {/* Endotoxin Vial Box */}
          <rect
            x="288"
            y="214"
            width="196"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke="#B45309"
            strokeOpacity="0.3"
          />
          {/* Endotoxin Vial Icon */}
          <rect x="300" y="226" width="32" height="32" rx="8" fill="#B45309" />
          <path
            d="M312 232 H320 V236 L323 241 V251 C323 252.5 321.5 253 320 253 H312 C310.5 253 309 252.5 309 251 V241 L312 236 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <line x1="311" y1="246" x2="321" y2="246" stroke="#FDE68A" strokeWidth="1.6" />

          <text
            x="342"
            y="239"
            fill="#181D24"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Endotoxin Indicator
          </text>
          <text
            x="342"
            y="254"
            fill="#747B8A"
            fontSize="9.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Pyrogen reduction challenge" : "Verifikasi reduksi pirogen"}
          </text>

          <text
            x="288"
            y="296"
            fill="#4E5563"
            fontSize="9.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn
              ? "Target: Sterile & pyrogen-free ampoules"
              : "Target: Ampul steril & bebas pirogen"}
          </text>
        </g>

        {/* Bottom Caption inside SVG */}
        <text
          x="260"
          y="338"
          textAnchor="middle"
          fill="#747B8A"
          fontSize="9.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          {isEn
            ? "Each load configuration undergoes full thermal distribution & penetration mapping"
            : "Masing-masing konfigurasi diuji Empty, Loaded Distribution & Heat Penetration"}
        </text>
      </svg>
    </div>
  );
}

/**
 * 4C: Continuous Depyrogenation Tunnel horizontal flow diagram
 * Washing Station -> Heating/Depyrogenation Zone (~300 °C, ~10 min) -> Cooling Zone -> Aseptic Area
 * With travelling TC & Endotoxin sample indicators along conveyor belt
 */
export function DepyrogenationTunnelDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white p-4 shadow-[0_6px_24px_-14px_rgba(24,29,36,0.12)] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.07] pb-2.5">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 4C · DEPYROGENATION TUNNEL"
            : "DIAGRAM 4C · DEPIROGENATION TUNNEL"}
        </span>
        <span className="font-mono text-[10px] text-[#747B8A]">
          {isEn ? "Inline Continuous Flow" : "Alur Kontinu Inline"}
        </span>
      </div>

      <svg
        viewBox="0 0 540 310"
        role="img"
        aria-label={
          isEn
            ? "Horizontal inline depyrogenation tunnel diagram from washing station through 300 degree heating zone and cooling zone to aseptic area"
            : "Diagram alur horizontal Depirogenation Tunnel dari Washing Station menuju Heating Zone 300 derajat, Cooling Zone, hingga Aseptic Area"
        }
        className="h-auto w-full"
      >
        {/* Zone 1: Washing Station */}
        <g>
          <rect
            x="14"
            y="40"
            width="104"
            height="126"
            rx="12"
            fill="#F0F9FF"
            stroke="#0284C7"
            strokeOpacity="0.4"
            strokeWidth="1.4"
          />
          <text
            x="66"
            y="62"
            textAnchor="middle"
            fill="#0369A1"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            STAGE 01
          </text>
          <text
            x="66"
            y="84"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Washing
          </text>
          <text
            x="66"
            y="99"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Station
          </text>
          <text
            x="66"
            y="126"
            textAnchor="middle"
            fill="#4E5563"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Inline Ampoule" : "Pencucian"}
          </text>
          <text
            x="66"
            y="139"
            textAnchor="middle"
            fill="#4E5563"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Washing" : "Ampul Inline"}
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <line x1="118" y1="103" x2="136" y2="103" stroke="#181D24" strokeWidth="1.8" />
        <polygon points="140,103 133,98 133,108" fill="#181D24" />

        {/* Zone 2: Heating / Depyrogenation Zone (Highlighted) */}
        <g>
          <rect
            x="142"
            y="26"
            width="160"
            height="154"
            rx="14"
            fill="#FFF7ED"
            stroke="#C2410C"
            strokeWidth="1.8"
          />
          <rect x="164" y="38" width="116" height="20" rx="5" fill="#FFEDD5" />
          <text
            x="222"
            y="51"
            textAnchor="middle"
            fill="#C2410C"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            HEATING ZONE
          </text>
          <text
            x="222"
            y="78"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Depyrogenation" : "Zona Depirogenasi"}
          </text>
          <text
            x="222"
            y="102"
            textAnchor="middle"
            fill="#C2410C"
            fontSize="17"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            ~300 °C
          </text>
          <text
            x="222"
            y="120"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "~10 min exposure" : "~10 menit pemaparan"}
          </text>

          {/* Travelling TC & Endotoxin indicators inside Heating Zone */}
          <circle cx="176" cy="148" r="5.5" fill="#4F56B8" />
          <circle cx="222" cy="148" r="5.5" fill="#4F56B8" />
          <circle cx="268" cy="148" r="5.5" fill="#4F56B8" />
          <rect x="195" y="159" width="54" height="14" rx="4" fill="#B45309" />
          <text
            x="222"
            y="169"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            ENDOTOXIN
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <line x1="302" y1="103" x2="320" y2="103" stroke="#181D24" strokeWidth="1.8" />
        <polygon points="324,103 317,98 317,108" fill="#181D24" />

        {/* Zone 3: Cooling Zone */}
        <g>
          <rect
            x="326"
            y="40"
            width="92"
            height="126"
            rx="12"
            fill="#F5F3EF"
            stroke="#4F56B8"
            strokeOpacity="0.4"
            strokeWidth="1.4"
          />
          <text
            x="372"
            y="62"
            textAnchor="middle"
            fill="#4F56B8"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            STAGE 03
          </text>
          <text
            x="372"
            y="88"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Cooling
          </text>
          <text
            x="372"
            y="103"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Zone
          </text>
          <text
            x="372"
            y="130"
            textAnchor="middle"
            fill="#4E5563"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "HEPA Cooled" : "Pendinginan"}
          </text>
          <text
            x="372"
            y="143"
            textAnchor="middle"
            fill="#4E5563"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Airflow" : "Terkendali"}
          </text>
        </g>

        {/* Arrow 3 -> 4 */}
        <line x1="418" y1="103" x2="436" y2="103" stroke="#181D24" strokeWidth="1.8" />
        <polygon points="440,103 433,98 433,108" fill="#181D24" />

        {/* Zone 4: Aseptic Area */}
        <g>
          <rect
            x="442"
            y="40"
            width="84"
            height="126"
            rx="12"
            fill="#ECFDF5"
            stroke="#059669"
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
          <text
            x="484"
            y="62"
            textAnchor="middle"
            fill="#047857"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            GRADE A
          </text>
          <text
            x="484"
            y="88"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Aseptic
          </text>
          <text
            x="484"
            y="103"
            textAnchor="middle"
            fill="#181D24"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            Area
          </text>
          <text
            x="484"
            y="130"
            textAnchor="middle"
            fill="#047857"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Ready for" : "Siap Filling"}
          </text>
          <text
            x="484"
            y="143"
            textAnchor="middle"
            fill="#047857"
            fontSize="9"
            fontFamily="var(--font-sans), sans-serif"
          >
            {isEn ? "Filling" : "Aseptik"}
          </text>
        </g>

        {/* Conveyor Belt Bar */}
        <g>
          <rect
            x="22"
            y="204"
            width="496"
            height="24"
            rx="12"
            fill="#181D24"
          />
          <line
            x1="44"
            y1="216"
            x2="496"
            y2="216"
            stroke="#9CA3AF"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <text
            x="270"
            y="246"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn
              ? "CONTINUOUS CONVEYOR BELT · CONTROLLED BELT SPEED & RESIDENCE TIME →"
              : "JALUR CONVEYOR KONTINU · KONTROL BELT SPEED & RESIDENCE TIME →"}
          </text>
        </g>

        {/* Legend Strip */}
        <g>
          <circle cx="98" cy="278" r="5" fill="#4F56B8" />
          <text x="110" y="282" fill="#4E5563" fontSize="9.5" fontFamily="var(--font-sans), sans-serif">
            {isEn
              ? "Travelling Thermocouples (Belt Width & Length)"
              : "Termokopel Berjalan (Lebar & Panjang Sabuk)"}
          </text>

          <rect x="342" y="272" width="16" height="12" rx="3" fill="#B45309" />
          <text x="364" y="282" fill="#4E5563" fontSize="9.5" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Endotoxin Indicator Samples" : "Sampel Endotoxin Indicator"}
          </text>
        </g>
      </svg>
    </div>
  );
}
