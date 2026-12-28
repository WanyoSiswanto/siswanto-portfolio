import Image from "next/image";
import { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
  variant?: "card" | "modal";
}

interface ProjectVisualConfig {
  src: string;
  alt: string;
  badge: string;
  objectPosition: "object-top" | "object-center";
  isLiveApp?: boolean;
}

const PROJECT_VISUALS: Record<ProjectVisualType, ProjectVisualConfig> = {
  valtrack: {
    src: "/images/thumb-cq-enterprise.png",
    alt: "Tangkapan layar antarmuka aplikasi web CQ Enterprise menampilkan dasbor monitoring kualifikasi, tingkat kepatuhan, kartu KPI, dan grafik status eksekusi program bulanan",
    badge: "Live App · 21 CFR Part 11",
    objectPosition: "object-top",
    isLiveApp: true,
  },
  sterilization: {
    src: "/images/thumb-sterilization.png",
    alt: "Ilustrasi ruang sterilisasi autoclave baja tahan karat di laboratorium farmasi GMP dengan vial uji media fill dan sensor termokopel validasi suhu",
    badge: "Autoclave & Media Fill",
    objectPosition: "object-center",
  },
  hvac: {
    src: "/images/thumb-hvac.png",
    alt: "Ilustrasi interior cleanroom farmasi GMP dengan panel filter HEPA di plafon, pengukur tekanan diferensial pada dinding, serta instrumen pemantau aliran udara dan partikel",
    badge: "HVAC & Cleanroom",
    objectPosition: "object-center",
  },
  lifecycle: {
    src: "/images/thumb-lifecycle.png",
    alt: "Ilustrasi mesin produksi farmasi baja tahan karat di ruang produksi GMP dengan perangkat dokumentasi kualifikasi IQ/OQ/PQ di meja inspeksi",
    badge: "FAT/SAT · IQ/OQ/PQ",
    objectPosition: "object-center",
  },
  linkedin: {
    src: "/images/thumb-linkedin.png",
    alt: "Ilustrasi meja kerja editorial dengan laptop menampilkan skema edukasi teknis CSV dan GAMP 5 bersama buku catatan serta gambar teknik HVAC",
    badge: "CSV · GAMP 5 · HVAC",
    objectPosition: "object-center",
  },
  "sql-analytics": {
    src: "/images/thumb-sql-analytics.png",
    alt: "Ilustrasi layar monitor menampilkan grafik tren suhu dan kepatuhan kalibrasi berbasis SQL dan Python bersama data logger laboratorium di meja kerja",
    badge: "SQL · Python · Excel",
    objectPosition: "object-center",
  },
};

export default function ProjectVisual({
  type,
  variant = "card",
}: ProjectVisualProps) {
  const visual = PROJECT_VISUALS[type];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F3EF]">
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        sizes={
          variant === "modal"
            ? "(max-width: 768px) 100vw, 672px"
            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className={`object-cover ${visual.objectPosition} ${
          variant === "card"
            ? "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            : ""
        }`}
      />

      {/* Very subtle bottom gradient for badge legibility without obscuring artwork */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
          visual.isLiveApp
            ? "from-[#181D24]/35 via-[#181D24]/10 to-transparent"
            : "from-[#181D24]/45 via-[#181D24]/12 to-transparent"
        }`}
      />

      {/* Minimal crisp category/tag chip */}
      <div className="pointer-events-none absolute bottom-3 left-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#181D24]/75 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-white backdrop-blur-xs">
          {visual.isLiveApp && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
          )}
          <span>{visual.badge}</span>
        </span>
      </div>
    </div>
  );
}
