import { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  switch (type) {
    case "valtrack":
      return <ValTrackPreview />;
    case "sterilization":
      return <SterilizationPreview />;
    case "hvac":
      return <HvacPreview />;
    case "lifecycle":
      return <LifecyclePreview />;
    case "linkedin":
      return <LinkedInPreview />;
    case "sql-analytics":
      return <SqlAnalyticsPreview />;
  }
}

/** Card 1: Dark UI Theme (#131720) — 21 CFR Part 11 & GAMP 5 Web App Monitoring */
function ValTrackPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#131720] p-4 text-white select-none"
    >
      {/* Subtle architectural grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(102,110,212,0.18),transparent_55%)]" />

      {/* Mini top app bar */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
          <span className="font-mono text-[9.5px] font-medium tracking-[0.08em] text-white/85">
            CQ ENTERPRISE · 21 CFR PART 11
          </span>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[8.5px] font-medium text-white/90">
          Live Demo
        </span>
      </div>

      {/* Status rows */}
      <div className="relative my-2.5 space-y-1.5 font-mono text-[9.5px]">
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <span className="text-white/90">KALIBRASI · ANNUAL PLAN</span>
          <span className="text-emerald-300">COMPLETED</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <span className="text-white/90">KUALIFIKASI · IQ/OQ/PQ</span>
          <span className="text-amber-300">IN PROGRESS</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <span className="text-white/90">VALIDASI · COMPLIANCE</span>
          <span className="text-emerald-300">MONITORED</span>
        </div>
      </div>

      {/* Audit trail footer */}
      <div className="relative flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[8.5px] text-white/55">
        <span>AUDIT TRAIL · GAMP 5</span>
        <span>cq-enterprise.vercel.app</span>
      </div>
    </div>
  );
}

/** Card 2: Warm Alabaster Report Theme (#EFECE5) — Autoclave Thermal Mapping & Media Fill */
function SterilizationPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EFECE5] p-4 text-[#181D24] select-none"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
            Protokol Sterilisasi
          </p>
          <p className="mt-0.5 text-[11.5px] font-semibold text-[#181D24]">
            Heat Penetration &amp; Media Fill
          </p>
        </div>
        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[9px] font-medium text-[#181D24] shadow-xs">
          121.1°C
        </span>
      </div>

      {/* Thermal Curve SVG */}
      <div className="my-2 rounded-xl border border-[#181D24]/[0.08] bg-white p-2.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[8.5px] text-[#747B8A]">
          <span>SUHU (°C)</span>
          <span className="text-[#4F56B8]">F0 ≥ 15 min</span>
        </div>
        <svg
          viewBox="0 0 240 68"
          className="h-[58px] w-full overflow-visible"
          fill="none"
        >
          {/* Reference grid lines */}
          <line
            x1="0"
            y1="14"
            x2="240"
            y2="14"
            stroke="#4F56B8"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="38"
            x2="240"
            y2="38"
            stroke="#181D24"
            strokeOpacity="0.08"
          />
          <line
            x1="0"
            y1="62"
            x2="240"
            y2="62"
            stroke="#181D24"
            strokeOpacity="0.12"
          />
          {/* Area under sterilization curve */}
          <path
            d="M4 60 C28 58, 42 20, 68 15 L172 15 C195 16, 210 48, 236 59 L236 62 L4 62 Z"
            fill="#666ED4"
            fillOpacity="0.11"
          />
          {/* Primary thermocouple curve */}
          <path
            d="M4 60 C28 58, 42 20, 68 15 L172 15 C195 16, 210 48, 236 59"
            stroke="#4F56B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Secondary probe */}
          <path
            d="M4 61 C32 60, 48 25, 74 18 L168 18 C192 20, 208 51, 236 60"
            stroke="#181D24"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      {/* Bottom pass indicators */}
      <div className="flex items-center justify-between font-mono text-[8.5px]">
        <span className="rounded bg-white px-2 py-0.5 text-[#181D24]">
          BI: Negatif
        </span>
        <span className="rounded bg-[#E9ECFA] px-2 py-0.5 text-[#4F56B8]">
          Endotoxin &amp; Media Fill OK
        </span>
      </div>
    </div>
  );
}

/** Card 3: Deep Slate Schematic Theme (#151A24) — HVAC Cleanroom Pressure Cascade */
function HvacPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#151A24] p-4 text-white select-none"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A8B0F2]">
          HVAC · Cleanroom Schematic
        </span>
        <span className="font-mono text-[8.5px] text-emerald-300">
          HEPA 0.002%
        </span>
      </div>

      {/* Pressure cascade boxes */}
      <div className="my-2 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#666ED4]/45 bg-[#666ED4]/15 p-2 text-center">
          <p className="font-mono text-[8px] text-white/65">GRADE B</p>
          <p className="mt-1 font-mono text-[12px] font-semibold text-white">
            +15 Pa
          </p>
        </div>
        <div className="rounded-lg border border-white/15 bg-white/[0.05] p-2 text-center">
          <p className="font-mono text-[8px] text-white/65">GRADE C</p>
          <p className="mt-1 font-mono text-[12px] font-semibold text-white">
            +10 Pa
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-center">
          <p className="font-mono text-[8px] text-white/65">GRADE D</p>
          <p className="mt-1 font-mono text-[12px] font-semibold text-white/90">
            +5 Pa
          </p>
        </div>
      </div>

      {/* Laminar Smoke Study airflow lines */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 font-mono text-[8.5px] text-white/75">
        <span>AIRFLOW: 0.45 m/s</span>
        <span className="text-[#A8B0F2]">SMOKE STUDY · LAMINAR</span>
      </div>
    </div>
  );
}

/** Card 4: Crisp Off-White Lifecycle Theme (#F7F6F3) — FAT/SAT & IQ/OQ/PQ Stepper */
function LifecyclePreview() {
  const stages = ["FAT", "SAT", "IQ", "OQ", "PQ"];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F7F6F3] p-4 text-[#181D24] select-none"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-[#747B8A]">
          Qualification Lifecycle
        </span>
        <span className="font-mono text-[8.5px] font-medium text-[#4F56B8]">
          CPOB / GMP
        </span>
      </div>

      {/* 5-Stage horizontal milestone flow */}
      <div className="my-2 flex items-center justify-between gap-1 rounded-xl border border-[#181D24]/[0.07] bg-white px-2.5 py-3">
        {stages.map((stage, idx) => (
          <div key={stage} className="flex items-center gap-1">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[8.5px] font-semibold ${
                  idx < 4
                    ? "bg-[#181D24] text-white"
                    : "bg-[#E9ECFA] text-[#4F56B8] ring-1 ring-[#666ED4]/40"
                }`}
              >
                {stage}
              </span>
            </div>
            {idx < stages.length - 1 && (
              <span className="h-px w-3 bg-[#181D24]/20 sm:w-4" />
            )}
          </div>
        ))}
      </div>

      {/* Production Equipment Pills */}
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[8.5px]">
        <span className="rounded-md border border-[#181D24]/[0.08] bg-white px-2 py-0.5 text-[#181D24]">
          Capsule Filling
        </span>
        <span className="rounded-md border border-[#181D24]/[0.08] bg-white px-2 py-0.5 text-[#181D24]">
          Tablet Press
        </span>
        <span className="rounded-md border border-[#181D24]/[0.08] bg-white px-2 py-0.5 text-[#4E5563]">
          Blister Line
        </span>
      </div>
    </div>
  );
}

/** Card 5: Editorial White Card Theme (#FAF9F6) — LinkedIn Educational Series */
function LinkedInPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF9F6] p-4 text-[#181D24] select-none"
    >
      <div className="flex items-center justify-between border-b border-[#181D24]/[0.08] pb-2">
        <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
          Seri Edukasi · LinkedIn
        </span>
        <span className="font-mono text-[8.5px] text-[#747B8A]">
          @wanyosiswanto
        </span>
      </div>

      <div className="my-2 rounded-xl border border-[#181D24]/[0.07] bg-white p-3 shadow-2xs">
        <p className="font-editorial text-[14px] leading-snug font-semibold text-[#181D24]">
          Memahami CSV, GAMP 5 &amp; Parameter Kritis HVAC Cleanroom
        </p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-[#4E5563]">
          Ringkasan praktik validasi farmasi: integritas data, HEPA, DP, dan
          pendekatan berbasis risiko.
        </p>
      </div>

      <div className="flex items-center gap-1.5 font-mono text-[8.5px]">
        <span className="rounded-full bg-[#E9ECFA] px-2.5 py-0.5 text-[#4F56B8]">
          CSV
        </span>
        <span className="rounded-full bg-[#E9ECFA] px-2.5 py-0.5 text-[#4F56B8]">
          GAMP 5
        </span>
        <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[#181D24]">
          HVAC
        </span>
      </div>
    </div>
  );
}

/** Card 6: Soft Periwinkle-Lavender Dashboard Theme — SQL & Python Calibration Analytics */
function SqlAnalyticsPreview() {
  const bars = [58, 72, 66, 84, 92, 88];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#DCDEF6_0%,#EAE8F8_100%)] p-4 text-[#181D24] select-none"
    >
      {/* Floating white SQL snippet panel */}
      <div className="rounded-xl border border-white/90 bg-white/92 p-2.5 shadow-[0_8px_20px_-10px_rgba(24,29,36,0.16)]">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[8px] text-[#747B8A]">
          <span>calibration_tracker.sql</span>
          <span className="text-[#4F56B8]">SQL · Python · Excel</span>
        </div>
        <pre className="overflow-hidden font-mono text-[8.5px] leading-[1.45] text-[#181D24]">
          <span className="text-[#4F56B8]">SELECT</span> asset_id, due_date
          {"\n"}
          <span className="text-[#4F56B8]">FROM</span> cal_schedule{" "}
          <span className="text-[#4F56B8]">WHERE</span> status ={" "}
          <span className="text-[#22A06B]">&apos;DUE&apos;</span>;
        </pre>
      </div>

      {/* Mini compliance bar readout */}
      <div className="mt-2.5 flex items-end justify-between gap-2 rounded-xl border border-white/80 bg-white/80 px-3 py-2">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#747B8A]">
            Kepatuhan Jadwal
          </p>
          <p className="mt-0.5 font-mono text-[10.5px] font-semibold text-[#181D24]">
            Data Cleaning &amp; Tren
          </p>
        </div>
        <div className="flex h-7 items-end gap-1">
          {bars.map((height, index) => (
            <span
              key={index}
              style={{ height: `${Math.round((height / 100) * 26)}px` }}
              className={`w-2 rounded-t-xs ${
                index === bars.length - 1 ? "bg-[#4F56B8]" : "bg-[#666ED4]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
