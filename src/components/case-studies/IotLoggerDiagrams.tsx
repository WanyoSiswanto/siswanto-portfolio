"use client";

import type { Language } from "@/context/LanguageContext";

interface DiagramProps {
  lang: Language;
}

/**
 * Diagram 4A: System Architecture Block Diagram
 * DS18B20 Sensor -> ESP32 (Arduino Code + Wi-Fi / Battery) -> Cloud DB (Supabase/Neon/Firebase) -> Monitoring Dashboard
 */
export function IotArchitectureDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  const nodes = [
    {
      x: 16,
      w: 112,
      code: "01",
      title: "DS18B20",
      sub1: isEn ? "Digital 1-Wire" : "Sensor Digital",
      sub2: isEn ? "Periodic Read" : "Baca Periodik",
      fill: "#F0FDFA",
      stroke: "#0F766E",
    },
    {
      x: 148,
      w: 122,
      code: "02",
      title: "ESP32 MCU",
      sub1: "Arduino IDE",
      sub2: isEn ? "Wi-Fi + Battery" : "Wi-Fi + Baterai",
      fill: "#E9ECFA",
      stroke: "#4F56B8",
    },
    {
      x: 290,
      w: 118,
      code: "03",
      title: "Cloud DB",
      sub1: "Supabase / Neon",
      sub2: "or Firebase",
      fill: "#F8F7F4",
      stroke: "#181D24",
    },
    {
      x: 428,
      w: 96,
      code: "04",
      title: "Dashboard",
      sub1: isEn ? "Live Trend" : "Tren Suhu",
      sub2: isEn ? "Remote Log" : "Log Gudang",
      fill: "#FFFBEB",
      stroke: "#B45309",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#4F56B8]">
          {isEn
            ? "DIAGRAM 01 · SYSTEM BLOCK ARCHITECTURE"
            : "DIAGRAM 01 · BLOK ARSITEKTUR SISTEM"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          DS18B20 · ESP32 · Cloud · Web
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 248"
          role="img"
          aria-label={
            isEn
              ? "IoT temperature data logger architecture diagram from DS18B20 sensor through ESP32 with Wi-Fi and battery support to Cloud Database and Web Monitoring Dashboard"
              : "Diagram arsitektur IoT data logger suhu dari sensor DS18B20 melalui ESP32 dengan Wi-Fi dan baterai menuju Cloud Database dan Web Monitoring Dashboard"
          }
          className="h-auto w-full"
        >
          {/* Main 4 Architecture Blocks */}
          {nodes.map((node, idx) => (
            <g key={node.code}>
              <rect
                x={node.x}
                y="24"
                width={node.w}
                height="98"
                rx="10"
                fill={node.fill}
                stroke={node.stroke}
                strokeWidth="1.5"
              />
              <text
                x={node.x + node.w / 2}
                y="43"
                textAnchor="middle"
                fill={node.stroke}
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono), monospace"
              >
                {node.code}
              </text>
              <text
                x={node.x + node.w / 2}
                y="63"
                textAnchor="middle"
                fill="#181D24"
                fontSize="11.5"
                fontWeight="700"
              >
                {node.title}
              </text>
              <text
                x={node.x + node.w / 2}
                y="84"
                textAnchor="middle"
                fill="#4E5563"
                fontSize="9.2"
              >
                {node.sub1}
              </text>
              <text
                x={node.x + node.w / 2}
                y="100"
                textAnchor="middle"
                fill="#4E5563"
                fontSize="9.2"
              >
                {node.sub2}
              </text>

              {/* Connecting Arrow to Next Block */}
              {idx < nodes.length - 1 && (
                <g>
                  <line
                    x1={node.x + node.w + 2}
                    y1="73"
                    x2={nodes[idx + 1].x - 7}
                    y2="73"
                    stroke="#181D24"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points={`${nodes[idx + 1].x - 8},68.5 ${nodes[idx + 1].x - 1},73 ${nodes[idx + 1].x - 8},77.5`}
                    fill="#181D24"
                  />
                </g>
              )}
            </g>
          ))}

          {/* Protocol / Signal Labels above arrows */}
          <text
            x="138"
            y="16"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            1-Wire
          </text>
          <text
            x="280"
            y="16"
            textAnchor="middle"
            fill="#4F56B8"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            HTTPS / JSON
          </text>
          <text
            x="418"
            y="16"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            REST / Query
          </text>

          {/* Bottom Power & Future GxP Readiness Bar */}
          <line
            x1="209"
            y1="122"
            x2="209"
            y2="146"
            stroke="#4F56B8"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <rect
            x="16"
            y="146"
            width="508"
            height="88"
            rx="10"
            fill="#F8F7F4"
            stroke="#181D24"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <text
            x="30"
            y="165"
            fill="#4F56B8"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn
              ? "POWER & GxP UPGRADE PATH (REGULATED PHARMA ADOPTION)"
              : "CATU DAYA & JALUR KESIAPAN GxP (ADOPSI FARMASI TEREGULASI)"}
          </text>
          <text x="30" y="184" fill="#181D24" fontSize="9.2" fontWeight="600">
            {isEn
              ? "Power Supply: AC Mains or Portable Battery Backup"
              : "Catu Daya: Listrik AC Langsung atau Baterai Portabel"}
          </text>
          <text x="30" y="201" fill="#181D24" fontSize="9.2" fontWeight="600">
            {isEn
              ? "GxP Next Steps: Traceable Calibration · Local Buffer (ALCOA+) · Excursion Alarm"
              : "Tahap GxP: Kalibrasi Tertelusur · Local Buffer (ALCOA+) · Alarm Excursion"}
          </text>
          <text x="30" y="219" fill="#5B6270" fontSize="8.5">
            {isEn
              ? "Status: Functional PoC verified for periodic reading, Wi-Fi upload, and cloud monitoring."
              : "Status: PoC fungsional teruji untuk pembacaan berkala, unggah Wi-Fi, dan monitoring cloud."}
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Diagram 4B: Prototype Hardware Interface + Simulated Warehouse Temperature Trend
 */
export function IotPrototypeDashboardDiagram({ lang }: DiagramProps) {
  const isEn = lang === "en";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#181D24]/10 bg-white shadow-[0_6px_24px_-14px_rgba(24,29,36,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181D24]/[0.08] bg-[#FAF9F6] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0F766E]">
          {isEn
            ? "DIAGRAM 02 · PROTOTYPE MODULE & TELEMETRY PROFILE"
            : "DIAGRAM 02 · SKEMA PROTOTIPE & PROFIL TELEMETRI"}
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#5B6270]">
          {isEn ? "Hardware Bench + Trend" : "Rangkaian + Tren Suhu"}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 540 248"
          role="img"
          aria-label={
            isEn
              ? "Hardware prototype wiring overview of DS18B20 probe connected to ESP32 paired with a simulated warehouse temperature monitoring trend between 20 and 25 degrees Celsius"
              : "Gambaran rangkaian prototipe probe DS18B20 terhubung ke ESP32 disertai simulasi grafik pemantauan suhu gudang pada rentang 20 hingga 25 derajat Celsius"
          }
          className="h-auto w-full"
        >
          {/* Left Panel: Hardware Wiring Schematic */}
          <rect
            x="16"
            y="14"
            width="192"
            height="220"
            rx="10"
            fill="#FAF9F6"
            stroke="#181D24"
            strokeOpacity="0.14"
          />
          <text
            x="30"
            y="34"
            fill="#4F56B8"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "HARDWARE NODE" : "NODE PERANGKAT KERAS"}
          </text>

          {/* DS18B20 Probe Box */}
          <rect
            x="30"
            y="46"
            width="164"
            height="42"
            rx="8"
            fill="#F0FDFA"
            stroke="#0F766E"
            strokeWidth="1.3"
          />
          <text
            x="112"
            y="64"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10.2"
            fontWeight="700"
          >
            DS18B20 Digital Probe
          </text>
          <text
            x="112"
            y="78"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="8.5"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "1-Wire Bus · 4.7k Pull-Up" : "Bus 1-Wire · Pull-Up 4,7k"}
          </text>

          {/* Connector line */}
          <line
            x1="112"
            y1="88"
            x2="112"
            y2="108"
            stroke="#181D24"
            strokeWidth="1.4"
          />
          <polygon points="108,105 112,111 116,105" fill="#181D24" />

          {/* ESP32 Board Box */}
          <rect
            x="30"
            y="112"
            width="164"
            height="58"
            rx="8"
            fill="#181D24"
          />
          <text
            x="112"
            y="132"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.8"
            fontWeight="700"
          >
            ESP32 Dev Module
          </text>
          <text
            x="112"
            y="147"
            textAnchor="middle"
            fill="#C7CBEF"
            fontSize="8.3"
            fontFamily="var(--font-mono), monospace"
          >
            Arduino C++ · Wi-Fi STA
          </text>
          <text
            x="112"
            y="160"
            textAnchor="middle"
            fill="#9CA3AF"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "Interval JSON Push" : "Kirim JSON Berkala"}
          </text>

          {/* Power Pill */}
          <rect
            x="30"
            y="182"
            width="164"
            height="38"
            rx="8"
            fill="#FFFFFF"
            stroke="#181D24"
            strokeOpacity="0.16"
          />
          <text
            x="112"
            y="198"
            textAnchor="middle"
            fill="#181D24"
            fontSize="9"
            fontWeight="600"
          >
            {isEn ? "Dual Power Option" : "Opsi Catu Daya"}
          </text>
          <text
            x="112"
            y="212"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="8.3"
            fontFamily="var(--font-mono), monospace"
          >
            5V USB / Li-Ion Backup
          </text>

          {/* Right Panel: Simulated Temperature Dashboard Curve */}
          <rect
            x="222"
            y="14"
            width="302"
            height="220"
            rx="10"
            fill="#FFFFFF"
            stroke="#181D24"
            strokeOpacity="0.14"
          />
          <text
            x="238"
            y="34"
            fill="#0F766E"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn
              ? "SIMULATED WAREHOUSE LOG (20 - 25 °C BAND)"
              : "CONTOH GRAFIK SUHU GUDANG (RENTANG 20 - 25 °C)"}
          </text>

          {/* KPI Pills inside dashboard mockup */}
          <rect
            x="238"
            y="44"
            width="84"
            height="30"
            rx="6"
            fill="#F0FDFA"
            stroke="#0F766E"
            strokeOpacity="0.3"
          />
          <text
            x="280"
            y="57"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="7.5"
            fontFamily="var(--font-mono), monospace"
          >
            {isEn ? "CURRENT" : "SAAT INI"}
          </text>
          <text
            x="280"
            y="69"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            22.4 °C
          </text>

          <rect
            x="330"
            y="44"
            width="84"
            height="30"
            rx="6"
            fill="#E9ECFA"
            stroke="#4F56B8"
            strokeOpacity="0.3"
          />
          <text
            x="372"
            y="57"
            textAnchor="middle"
            fill="#4F56B8"
            fontSize="7.5"
            fontFamily="var(--font-mono), monospace"
          >
            SPEC LIMIT
          </text>
          <text
            x="372"
            y="69"
            textAnchor="middle"
            fill="#181D24"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            20 - 25 °C
          </text>

          <rect
            x="422"
            y="44"
            width="86"
            height="30"
            rx="6"
            fill="#FAF9F6"
            stroke="#181D24"
            strokeOpacity="0.14"
          />
          <text
            x="465"
            y="57"
            textAnchor="middle"
            fill="#5B6270"
            fontSize="7.5"
            fontFamily="var(--font-mono), monospace"
          >
            STATUS
          </text>
          <text
            x="465"
            y="69"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            ONLINE
          </text>

          {/* Chart Plot Area */}
          {/* Safe Band 20-25 C */}
          <rect
            x="262"
            y="108"
            width="244"
            height="64"
            fill="#0F766E"
            fillOpacity="0.08"
          />
          {/* Upper limit line 25 C */}
          <line
            x1="262"
            y1="108"
            x2="506"
            y2="108"
            stroke="#B45309"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          {/* Lower limit line 20 C */}
          <line
            x1="262"
            y1="172"
            x2="506"
            y2="172"
            stroke="#4F56B8"
            strokeWidth="1"
            strokeDasharray="4 3"
          />

          {/* Y-axis labels */}
          <text
            x="256"
            y="111"
            textAnchor="end"
            fill="#B45309"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            25°
          </text>
          <text
            x="256"
            y="143"
            textAnchor="end"
            fill="#5B6270"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            22.5°
          </text>
          <text
            x="256"
            y="175"
            textAnchor="end"
            fill="#4F56B8"
            fontSize="8"
            fontFamily="var(--font-mono), monospace"
          >
            20°
          </text>

          {/* Axes */}
          <line
            x1="262"
            y1="92"
            x2="262"
            y2="196"
            stroke="#181D24"
            strokeOpacity="0.25"
          />
          <line
            x1="262"
            y1="196"
            x2="506"
            y2="196"
            stroke="#181D24"
            strokeOpacity="0.25"
          />

          {/* Temperature Curve */}
          <path
            d="M 266 150 C 292 146, 308 134, 332 138 C 356 142, 374 128, 398 132 C 422 136, 444 148, 468 140 C 482 136, 494 139, 504 141"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Sample Data Points */}
          {[
            [266, 150],
            [302, 139],
            [332, 138],
            [368, 133],
            [398, 132],
            [434, 143],
            [468, 140],
            [504, 141],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill="#FFFFFF"
              stroke="#0F766E"
              strokeWidth="1.6"
            />
          ))}

          {/* X-axis timestamps */}
          {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t, i) => (
            <text
              key={t}
              x={268 + i * 58}
              y="210"
              textAnchor="middle"
              fill="#5B6270"
              fontSize="7.8"
              fontFamily="var(--font-mono), monospace"
            >
              {t}
            </text>
          ))}

          <text
            x="384"
            y="226"
            textAnchor="middle"
            fill="#747B8A"
            fontSize="7.8"
          >
            {isEn
              ? "Illustrative PoC telemetry curve (not confidential facility data)"
              : "Kurva telemetri ilustrasi PoC (bukan data rahasia fasilitas)"}
          </text>
        </svg>
      </div>
    </div>
  );
}
