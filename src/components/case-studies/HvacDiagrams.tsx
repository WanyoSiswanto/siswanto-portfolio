"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * 4A: Pressure Cascade Schemes (Cascade, Bubble & Sink)
 * Unified 540px viewBox, WCAG-AA semantic tokens, crisp HTML header & legend
 */
export function PressureCascadeDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 4A · DIFFERENTIAL PRESSURE"
            : "DIAGRAM 4A · PERBEDAAN TEKANAN (DP)"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          {isEn ? "Min. Delta P >= 10-15 Pa" : "Delta P Min. >= 10-15 Pa"}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 320"
          role="img"
          aria-label={
            isEn
              ? "Cleanroom differential pressure schemes showing Cascade, Bubble, and Sink airflow directions"
              : "Skema perbedaan tekanan ruang bersih menampilkan pola Cascade, Bubble, dan Sink beserta arah aliran udara"
          }
          className="h-auto w-full"
        >
          {/* Row 1: CASCADE */}
          <g>
            <text
              x="16"
              y="22"
              fill="#4F56B8"
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-mono), monospace"
            >
              1. CASCADE ({isEn ? "Stepped Positive" : "Tekanan Menurun Bertingkat"})
            </text>

            {/* Room A +30 Pa */}
            <rect
              x="16"
              y="32"
              width="144"
              height="62"
              rx="10"
              fill="#E9ECFA"
              stroke="#4F56B8"
              strokeWidth="1.5"
            />
            <text x="88" y="56" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Core Room (Grade B)" : "Ruang Inti (Kelas B)"}
            </text>
            <text x="88" y="77" textAnchor="middle" fill="#4F56B8" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +30 Pa
            </text>

            {/* Arrow -> */}
            <line x1="164" y1="63" x2="192" y2="63" stroke="#181D24" strokeWidth="2" />
            <polygon points="196,63 188,58 188,68" fill="#181D24" />

            {/* Room B +15 Pa */}
            <rect
              x="200"
              y="32"
              width="140"
              height="62"
              rx="10"
              fill="#F5F3EF"
              stroke="#181D24"
              strokeOpacity="0.28"
              strokeWidth="1.3"
            />
            <text x="270" y="56" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Airlock (Grade C)" : "Airlock (Kelas C)"}
            </text>
            <text x="270" y="77" textAnchor="middle" fill="#181D24" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +15 Pa
            </text>

            {/* Arrow -> */}
            <line x1="344" y1="63" x2="372" y2="63" stroke="#181D24" strokeWidth="2" />
            <polygon points="376,63 368,58 368,68" fill="#181D24" />

            {/* Room C +5 Pa */}
            <rect
              x="380"
              y="32"
              width="144"
              height="62"
              rx="10"
              fill="#FFFFFF"
              stroke="#181D24"
              strokeOpacity="0.22"
              strokeWidth="1.3"
            />
            <text x="452" y="56" textAnchor="middle" fill="#4E5563" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Corridor (Grade D)" : "Koridor (Kelas D)"}
            </text>
            <text x="452" y="77" textAnchor="middle" fill="#4E5563" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +5 Pa
            </text>
          </g>

          {/* Row 2: BUBBLE */}
          <g>
            <text
              x="16"
              y="126"
              fill="#0F766E"
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-mono), monospace"
            >
              2. BUBBLE ({isEn ? "Sterile Product Protection" : "Proteksi Produk Steril"})
            </text>

            {/* Left Surrounding +15 Pa */}
            <rect
              x="16"
              y="136"
              width="144"
              height="62"
              rx="10"
              fill="#F8F7F4"
              stroke="#181D24"
              strokeOpacity="0.24"
              strokeWidth="1.3"
            />
            <text x="88" y="160" textAnchor="middle" fill="#4E5563" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Adjacent Area" : "Area Sekitar"}
            </text>
            <text x="88" y="181" textAnchor="middle" fill="#4E5563" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +15 Pa
            </text>

            {/* Arrow <- (outward from center) */}
            <line x1="196" y1="167" x2="168" y2="167" stroke="#0F766E" strokeWidth="2" />
            <polygon points="164,167 172,162 172,172" fill="#0F766E" />

            {/* Center Bubble +30 Pa */}
            <rect
              x="200"
              y="136"
              width="140"
              height="62"
              rx="10"
              fill="#F0FDFA"
              stroke="#0F766E"
              strokeWidth="1.6"
            />
            <text x="270" y="160" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Positive Airlock" : "Airlock Positif"}
            </text>
            <text x="270" y="181" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +30 Pa
            </text>

            {/* Arrow -> (outward from center) */}
            <line x1="344" y1="167" x2="372" y2="167" stroke="#0F766E" strokeWidth="2" />
            <polygon points="376,167 368,162 368,172" fill="#0F766E" />

            {/* Right Surrounding +15 Pa */}
            <rect
              x="380"
              y="136"
              width="144"
              height="62"
              rx="10"
              fill="#F8F7F4"
              stroke="#181D24"
              strokeOpacity="0.24"
              strokeWidth="1.3"
            />
            <text x="452" y="160" textAnchor="middle" fill="#4E5563" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Corridor" : "Koridor"}
            </text>
            <text x="452" y="181" textAnchor="middle" fill="#4E5563" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +15 Pa
            </text>
          </g>

          {/* Row 3: SINK */}
          <g>
            <text
              x="16"
              y="230"
              fill="#B45309"
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-mono), monospace"
            >
              3. SINK ({isEn ? "Dust / Potent Containment" : "Penahanan Debu / Bahan Aktif"})
            </text>

            {/* Left Surrounding +15 Pa */}
            <rect
              x="16"
              y="240"
              width="144"
              height="62"
              rx="10"
              fill="#F8F7F4"
              stroke="#181D24"
              strokeOpacity="0.24"
              strokeWidth="1.3"
            />
            <text x="88" y="264" textAnchor="middle" fill="#4E5563" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Corridor" : "Koridor"}
            </text>
            <text x="88" y="285" textAnchor="middle" fill="#4E5563" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +15 Pa
            </text>

            {/* Arrow -> (inward to sink) */}
            <line x1="164" y1="271" x2="192" y2="271" stroke="#B45309" strokeWidth="2" />
            <polygon points="196,271 188,266 188,276" fill="#B45309" />

            {/* Center Sink 0 Pa */}
            <rect
              x="200"
              y="240"
              width="140"
              height="62"
              rx="10"
              fill="#FFFBEB"
              stroke="#B45309"
              strokeWidth="1.6"
            />
            <text x="270" y="264" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Containment Room" : "Ruang Negatif (Sink)"}
            </text>
            <text x="270" y="285" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              0 Pa
            </text>

            {/* Arrow <- (inward to sink) */}
            <line x1="376" y1="271" x2="348" y2="271" stroke="#B45309" strokeWidth="2" />
            <polygon points="344,271 352,266 352,276" fill="#B45309" />

            {/* Right Surrounding +15 Pa */}
            <rect
              x="380"
              y="240"
              width="144"
              height="62"
              rx="10"
              fill="#F8F7F4"
              stroke="#181D24"
              strokeOpacity="0.24"
              strokeWidth="1.3"
            />
            <text x="452" y="264" textAnchor="middle" fill="#4E5563" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              {isEn ? "Adjacent Area" : "Area Sekitar"}
            </text>
            <text x="452" y="285" textAnchor="middle" fill="#4E5563" fontSize="13" fontWeight="700" fontFamily="var(--font-mono), monospace">
              +15 Pa
            </text>
          </g>
        </svg>
      </div>

      <div className="border-t border-[#181D24]/[0.07] bg-[#FAF9F6] px-4 py-2.5 text-[11.5px] text-[#5B6270] sm:px-5">
        {isEn
          ? "Arrows indicate directional airflow from higher-pressure to lower-pressure zones."
          : "Tanda panah menunjukkan arah aliran udara dari zona bertekanan tinggi ke tekanan rendah."}
      </div>
    </div>
  );
}

/**
 * 4B: HEPA Filter Integrity Test Flow (ISO 14644-3:2019)
 * Supply duct -> Upstream Aerosol Challenge (PAO/DOP, 100%) -> HEPA Filter & Seal/Housing -> Downstream Photometer Probe Scan (<= 0.01%)
 */
export function HepaIntegrityDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 4B · HEPA INTEGRITY TEST"
            : "DIAGRAM 4B · UJI INTEGRITAS HEPA"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          ISO 14644-3:2019 · Limit &lt;= 0.01%
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 270"
          role="img"
          aria-label={
            isEn
              ? "HEPA filter integrity test flow diagram from upstream aerosol injection to downstream photometer scanning"
              : "Diagram alur pengujian integritas filter HEPA dari injeksi aerosol upstream hingga pemindaian photometer downstream"
          }
          className="h-auto w-full"
        >
          {/* Ducting Outline */}
          <rect
            x="20"
            y="64"
            width="498"
            height="136"
            rx="16"
            fill="#F8F7F4"
            stroke="#181D24"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />

          {/* Stage 1: Upstream Aerosol Injection */}
          <rect
            x="34"
            y="84"
            width="132"
            height="96"
            rx="10"
            fill="#FFFBEB"
            stroke="#B45309"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <text x="100" y="106" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono), monospace">
            UPSTREAM
          </text>
          <text x="100" y="126" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
            Aerosol Challenge
          </text>
          <text x="100" y="143" textAnchor="middle" fill="#4E5563" fontSize="10.5" fontFamily="var(--font-sans), sans-serif">
            (PAO / DOP)
          </text>
          <rect x="58" y="152" width="84" height="19" rx="5" fill="#B45309" />
          <text x="100" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="var(--font-mono), monospace">
            REF: 100%
          </text>

          {/* Upstream Sample Port Callout */}
          <line x1="100" y1="84" x2="100" y2="38" stroke="#B45309" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="34" y="14" width="132" height="26" rx="6" fill="#FFFFFF" stroke="#B45309" strokeOpacity="0.45" />
          <text x="100" y="31" textAnchor="middle" fill="#181D24" fontSize="10" fontWeight="600" fontFamily="var(--font-mono), monospace">
            {isEn ? "Upstream Port" : "Port Upstream"}
          </text>

          {/* Flow Arrow 1 -> 2 */}
          <line x1="170" y1="132" x2="196" y2="132" stroke="#181D24" strokeWidth="2" />
          <polygon points="200,132 192,127 192,137" fill="#181D24" />

          {/* Stage 2: HEPA Filter Media + Gasket/Housing */}
          <rect
            x="204"
            y="74"
            width="112"
            height="116"
            rx="10"
            fill="#181D24"
          />
          {/* Gasket frame indicators top & bottom */}
          <rect x="210" y="79" width="100" height="8" rx="3" fill="#666ED4" />
          <rect x="210" y="177" width="100" height="8" rx="3" fill="#666ED4" />
          {/* Pleated filter lines */}
          <path
            d="M220 98 L232 110 L244 98 L256 110 L268 98 L280 110 L292 98 L300 106"
            fill="none"
            stroke="#C5C9EE"
            strokeWidth="1.8"
          />
          <text x="260" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-sans), sans-serif">
            HEPA FILTER
          </text>
          <text x="260" y="154" textAnchor="middle" fill="#C5C9EE" fontSize="10" fontFamily="var(--font-mono), monospace">
            {isEn ? "Media & Gasket" : "Media & Seal"}
          </text>

          {/* Housing Callout Bottom */}
          <line x1="260" y1="190" x2="260" y2="224" stroke="#4F56B8" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="182" y="224" width="156" height="28" rx="6" fill="#E9ECFA" stroke="#4F56B8" strokeOpacity="0.4" />
          <text x="260" y="242" textAnchor="middle" fill="#181D24" fontSize="10" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Scan Media, Seal & Housing" : "Scan Media, Gasket & Frame"}
          </text>

          {/* Flow Arrow 2 -> 3 */}
          <line x1="320" y1="132" x2="346" y2="132" stroke="#0F766E" strokeWidth="2" />
          <polygon points="350,132 342,127 342,137" fill="#0F766E" />

          {/* Stage 3: Downstream Photometer Scanning */}
          <rect
            x="354"
            y="84"
            width="148"
            height="96"
            rx="10"
            fill="#F0FDFA"
            stroke="#0F766E"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <text x="428" y="106" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono), monospace">
            DOWNSTREAM
          </text>
          <text x="428" y="126" textAnchor="middle" fill="#181D24" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
            Photometer Probe
          </text>
          <text x="428" y="143" textAnchor="middle" fill="#4E5563" fontSize="10.5" fontFamily="var(--font-sans), sans-serif">
            {isEn ? "Overlapping Scan" : "Pemindaian Merata"}
          </text>
          <rect x="378" y="152" width="100" height="19" rx="5" fill="#0F766E" />
          <text x="428" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="var(--font-mono), monospace">
            PASS &lt;= 0.01%
          </text>
        </svg>
      </div>

      <div className="border-t border-[#181D24]/[0.07] bg-[#FAF9F6] px-4 py-2.5 text-[11.5px] text-[#5B6270] sm:px-5">
        {isEn
          ? "Leakage exceeding 0.01% of upstream aerosol concentration requires filter repair or replacement."
          : "Kebocoran melebihi 0,01% dari konsentrasi upstream menandakan perlunya perbaikan seal atau penggantian filter."}
      </div>
    </div>
  );
}

/**
 * 4C: Particle Sampling Grid & Airflow Visualization (Smoke Study)
 * Left: Cleanroom Grid Sampling Points (P1..P9, ISO 14644-1 Table A.1)
 * Right: Unidirectional / Laminar (Grade A) vs. Controlled Turbulent Flow (Grades B-E)
 */
export function ParticleGridSmokeDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  const gridPoints = [
    { id: "P1", x: 64, y: 82 },
    { id: "P2", x: 132, y: 82 },
    { id: "P3", x: 200, y: 82 },
    { id: "P4", x: 64, y: 146 },
    { id: "P5", x: 132, y: 146 },
    { id: "P6", x: 200, y: 146 },
    { id: "P7", x: 64, y: 210 },
    { id: "P8", x: 132, y: 210 },
    { id: "P9", x: 200, y: 210 },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 4C · PARTICLE GRID & SMOKE STUDY"
            : "DIAGRAM 4C · GRID PARTIKEL & SMOKE STUDY"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          ISO 14644-1 · Airflow Pattern
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 280"
          role="img"
          aria-label={
            isEn
              ? "Cleanroom particle sampling grid layout and comparison of laminar versus turbulent smoke study airflow"
              : "Denah grid titik sampling partikel ruang bersih dan perbandingan aliran udara laminar versus turbulen pada smoke study"
          }
          className="h-auto w-full"
        >
          {/* Left Panel: Cleanroom Particle Sampling Grid */}
          <g>
            <text
              x="24"
              y="26"
              fill="#181D24"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="var(--font-sans), sans-serif"
            >
              {isEn ? "A. Particle Sampling Grid (NL)" : "A. Grid Titik Ukur Partikel (NL)"}
            </text>
            <rect
              x="24"
              y="40"
              width="216"
              height="212"
              rx="12"
              fill="#F8F7F4"
              stroke="#181D24"
              strokeOpacity="0.24"
              strokeWidth="1.5"
            />
            {/* Grid Lines */}
            <line x1="96" y1="40" x2="96" y2="252" stroke="#181D24" strokeOpacity="0.12" strokeDasharray="4 4" />
            <line x1="168" y1="40" x2="168" y2="252" stroke="#181D24" strokeOpacity="0.12" strokeDasharray="4 4" />
            <line x1="24" y1="111" x2="240" y2="111" stroke="#181D24" strokeOpacity="0.12" strokeDasharray="4 4" />
            <line x1="24" y1="181" x2="240" y2="181" stroke="#181D24" strokeOpacity="0.12" strokeDasharray="4 4" />

            {/* Sampling Points */}
            {gridPoints.map((pt) => (
              <g key={pt.id}>
                <circle cx={pt.x} cy={pt.y} r="11" fill="#E9ECFA" stroke="#4F56B8" strokeWidth="1.4" />
                <text
                  x={pt.x}
                  y={pt.y + 3.5}
                  textAnchor="middle"
                  fill="#181D24"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono), monospace"
                >
                  {pt.id}
                </text>
              </g>
            ))}

            <text
              x="132"
              y="268"
              textAnchor="middle"
              fill="#5B6270"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              {isEn ? "Table A.1 / NL = 27 x (A / 1000)" : "Tabel A.1 / NL = 27 x (A / 1000)"}
            </text>
          </g>

          {/* Right Panel: Smoke Study Laminar vs Turbulent */}
          <g>
            <text
              x="272"
              y="26"
              fill="#181D24"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="var(--font-sans), sans-serif"
            >
              {isEn ? "B. Smoke Study Airflow Patterns" : "B. Pola Aliran Udara (Smoke Study)"}
            </text>

            {/* Top Box: Laminar / Unidirectional (Grade A) */}
            <rect
              x="272"
              y="40"
              width="244"
              height="98"
              rx="12"
              fill="#F0FDFA"
              stroke="#0F766E"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <text x="286" y="60" fill="#0F766E" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono), monospace">
              {isEn ? "UNIDIRECTIONAL / LAMINAR (GRADE A)" : "LAMINAR / UNIDIRECTIONAL (KELAS A)"}
            </text>
            {/* Parallel downward flow lines */}
            {[304, 344, 384, 424, 464, 496].map((x) => (
              <g key={x}>
                <line x1={x} y1="72" x2={x} y2="118" stroke="#0F766E" strokeWidth="1.8" />
                <polygon points={`${x},124 ${x - 4},116 ${x + 4},116`} fill="#0F766E" />
              </g>
            ))}

            {/* Bottom Box: Controlled Turbulent (Grades B-E) */}
            <rect
              x="272"
              y="154"
              width="244"
              height="98"
              rx="12"
              fill="#F8F9FF"
              stroke="#4F56B8"
              strokeOpacity="0.42"
              strokeWidth="1.4"
            />
            <text x="286" y="174" fill="#4F56B8" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono), monospace">
              {isEn ? "CONTROLLED TURBULENT (GRADES B-E)" : "TURBULEN TERKENDALI (KELAS B-E)"}
            </text>
            {/* Supply diffuser top center */}
            <rect x="366" y="182" width="56" height="8" rx="3" fill="#4F56B8" />
            {/* Smooth mixed swirl arrows to return grilles */}
            <path
              d="M384 190 C350 202, 326 208, 304 234"
              fill="none"
              stroke="#4F56B8"
              strokeWidth="1.8"
            />
            <polygon points="301,238 302,229 309,234" fill="#4F56B8" />

            <path
              d="M404 190 C438 202, 462 208, 484 234"
              fill="none"
              stroke="#4F56B8"
              strokeWidth="1.8"
            />
            <polygon points="487,238 479,234 486,229" fill="#4F56B8" />

            <path
              d="M394 190 C382 212, 406 218, 394 236"
              fill="none"
              stroke="#666ED4"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />

            <text
              x="394"
              y="268"
              textAnchor="middle"
              fill="#5B6270"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              {isEn ? "Verified free of dead zones & backflow" : "Terverifikasi bebas dead zone & backflow"}
            </text>
          </g>
        </svg>
      </div>

      <div className="border-t border-[#181D24]/[0.07] bg-[#FAF9F6] px-4 py-2.5 text-[11.5px] text-[#5B6270] sm:px-5">
        {isEn
          ? "Grid locations cover representative zones while smoke studies confirm directional control at doors and pass boxes."
          : "Pembagian grid mewakili luas ruang bersih, sedangkan smoke study memastikan kontrol aliran di pintu dan pass box."}
      </div>
    </div>
  );
}
