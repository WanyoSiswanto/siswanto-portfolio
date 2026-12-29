import type { Language } from "@/context/LanguageContext";

export interface CaseStudyStep {
  number: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  parameter: string;
  autoclave: string[];
  oven: string[];
  tunnel: string[];
}

export interface EquipmentDeepDive {
  id: "autoclave" | "oven" | "tunnel";
  code: string;
  title: string;
  contextLabel: string;
  context: string;
  strategyLabel: string;
  points: { label: string; text: string }[];
  diagramCaption: string;
}

export interface ImpactPoint {
  title: string;
  description: string;
}

export interface SterilizationCaseStudyCopy {
  backToPortfolio: string;
  downloadCv: string;
  kicker: string;
  title: string;
  subtitle: string;
  metadata: {
    equipmentLabel: string;
    equipmentValue: string;
    roleLabel: string;
    roleValue: string;
    regulatoryLabel: string;
    regulatoryValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  methodology: {
    eyebrow: string;
    title: string;
    description: string;
    steps: CaseStudyStep[];
  };
  matrix: {
    eyebrow: string;
    title: string;
    headers: {
      parameter: string;
      autoclave: string;
      oven: string;
      tunnel: string;
    };
    rows: ComparisonRow[];
  };
  deepDive: {
    eyebrow: string;
    title: string;
    items: EquipmentDeepDive[];
  };
  impact: {
    eyebrow: string;
    title: string;
    items: ImpactPoint[];
  };
  nextNav: {
    eyebrow: string;
    ctaLabel: string;
    nextTitle: string;
    comingSoonBadge: string;
    backAllProjects: string;
  };
}

export const STERILIZATION_CASE_STUDY: Record<
  Language,
  SterilizationCaseStudyCopy
> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker: "Studi Kasus Validasi • Sterile Manufacturing & QC",
    title: "Validasi Proses Sterilisasi Termal & Depirogenasi",
    subtitle:
      "Perancangan protokol Kualifikasi Kinerja (PQ), pemetaan termal ruang kosong dan bermuatan (empty & loaded chamber), uji penetrasi panas, serta verifikasi Biological Indicator (BI) dan endotoksin pada Autoclave, Dry Heat Oven, dan Depyrogenation Tunnel.",
    metadata: {
      equipmentLabel: "Peralatan",
      equipmentValue:
        "Autoclave (Moist Heat) • Oven (Dry Heat) • Depyrogenation Tunnel (Inline)",
      roleLabel: "Peran",
      roleValue:
        "Penyusunan Protokol PQ • Perancangan Konfigurasi Muatan & Titik Sensor • Eksekusi & Evaluasi Data • Laporan Validasi",
      regulatoryLabel: "Fokus Regulasi",
      regulatoryValue:
        "CPOB / GMP • Thermal Mapping • Heat Penetration • BI & Endotoxin Challenge",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Setiap peralatan sterilisasi dan depirogenasi memiliki perilaku perpindahan panas dan profil penggunaan aktual yang berbeda. Studi kasus ini merangkum pendekatan sistematis saya dalam membagi konfigurasi siklus berdasarkan worst-case load, memetakan distribusi suhu pada ruang kosong dan ruang bermuatan, serta memverifikasi efektivitas proses melalui tantangan biologis dan endotoksin.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Pemisahan konfigurasi siklus (media cair vs. peralatan, sterilisasi vs. depirogenasi) selaras dengan worst-case load aktual.",
        "Penempatan sensor termokopel staggered memetakan cold spot secara terukur dari ruang kosong hingga penetrasi panas inti beban.",
        "Verifikasi tantangan Biological Indicator (BI) dan Endotoxin Indicator memastikan kesiapan operasional sebelum produksi steril dan Media Fill.",
      ],
    },
    methodology: {
      eyebrow: "PENDEKATAN & ALUR KERJA VALIDASI",
      title: "Metodologi Kualifikasi Kinerja (PQ)",
      description:
        "Sebelum pengujian dimulai, protokol disusun berdasarkan kondisi pemakaian aktual di lapangan, bukan hanya mengacu pada spesifikasi bawaan mesin.",
      steps: [
        {
          number: "01",
          title: "Identifikasi Kebutuhan Pengguna (User Load Mapping)",
          description:
            "Memetakan seluruh jenis muatan (load) yang rutin diproses, seperti media cair, peralatan produksi atau gelas kosong, dan ampul, lalu mengelompokkannya ke dalam konfigurasi siklus worst-case yang relevan.",
        },
        {
          number: "02",
          title: "Pemetaan Distribusi Ruang Kosong (Empty Chamber Distribution)",
          description:
            "Menempatkan sensor termokopel terkalibrasi secara merata dan tidak segaris (staggered) di seluruh area ruang untuk menilai keseragaman suhu serta mengidentifikasi titik terdingin (cold spot) alami alat.",
        },
        {
          number: "03",
          title: "Pemetaan Distribusi Bermuatan (Loaded Chamber Distribution)",
          description:
            "Menguji kembali pola aliran panas saat ruang diisi beban aktual untuk menilai apakah massa muatan menghambat sirkulasi uap atau udara panas.",
        },
        {
          number: "04",
          title:
            "Uji Penetrasi Panas & Verifikasi Tantangan (Heat Penetration & Challenge Test)",
          description:
            "Memasang sensor di dalam inti beban terdingin yang didampingi Biological Indicator (BI) atau Endotoxin Indicator untuk membuktikan tercapainya letalitas sterilisasi atau reduksi pirogen.",
        },
      ],
    },
    matrix: {
      eyebrow: "MATRIKS PERBANDINGAN PERALATAN",
      title: "Ringkasan Konfigurasi & Metode Verifikasi",
      headers: {
        parameter: "Parameter Teknis",
        autoclave: "Autoclave (Moist Heat)",
        oven: "Dry Heat Oven",
        tunnel: "Depyrogenation Tunnel (Inline)",
      },
      rows: [
        {
          parameter: "Tujuan Proses",
          autoclave: ["Sterilisasi media cair & peralatan/wadah"],
          oven: ["Sterilisasi saja atau sterilisasi + depirogenasi"],
          tunnel: ["Pencucian inline → pengeringan → depirogenasi kontinu"],
        },
        {
          parameter: "Konfigurasi Umum",
          autoclave: [
            "Media: ~121 °C / 15 menit",
            "Equipment: ~121 °C / 20 menit",
          ],
          oven: [
            "Sterilisasi: ~170–180 °C / 60 menit",
            "Depirogenasi: ≥ 250 °C / 60 menit",
          ],
          tunnel: ["Depirogenasi: ~300 °C / ~10 menit pemaparan panas"],
        },
        {
          parameter: "Tahap Pemetaan",
          autoclave: [
            "Empty chamber, loaded distribution & heat penetration",
          ],
          oven: ["Empty chamber, loaded distribution & heat penetration"],
          tunnel: [
            "Profil suhu sepanjang zona panas berdasarkan kecepatan conveyor",
          ],
        },
        {
          parameter: "Tantangan Biologis / Kimia",
          autoclave: ["Biological Indicator (BI) sesuai kebutuhan siklus"],
          oven: ["Sterilisasi: BI", "Depirogenasi: Sampel Endotoksin"],
          tunnel: ["Sampel Endotoxin Indicator (evaluasi reduksi pirogen)"],
        },
      ],
    },
    deepDive: {
      eyebrow: "DETAIL VALIDASI PER PERALATAN",
      title: "Strategi Pengujian & Konfigurasi Sensor",
      items: [
        {
          id: "autoclave",
          code: "4A",
          title: "Autoclave (Moist Heat Sterilization)",
          contextLabel: "Konteks & Tantangan",
          context:
            "Sterilisasi uap basah menuntut pemisahan siklus karena cairan (media) membutuhkan waktu pemanasan dan pendinginan yang berbeda dibanding peralatan atau wadah gelas kosong.",
          strategyLabel: "Konfigurasi & Strategi Pengujian",
          points: [
            {
              label: "Konfigurasi Load Media (121 °C, 15 menit)",
              text: "Fokus memastikan panas menembus hingga ke inti volume cairan terbesar tanpa merusak stabilitas media.",
            },
            {
              label: "Konfigurasi Load Equipment (121 °C, 20 menit)",
              text: "Fokus memastikan uap jenuh mampu menjangkau seluruh permukaan dan bagian dalam peralatan yang terbungkus.",
            },
            {
              label: "Tahapan Uji",
              text: "Dilaksanakan berurutan mulai dari Empty Chamber Distribution, Loaded Chamber Distribution, hingga Heat Penetration Test.",
            },
            {
              label: "Verifikasi Akhir",
              text: "Penempatan Biological Indicator (BI) pada titik terdingin (cold spot) yang teridentifikasi dari data termokopel.",
            },
          ],
          diagramCaption:
            "Skema penempatan termokopel (TC) tidak segaris (staggered) dan Biological Indicator (BI) pada Autoclave vertikal bertingkat.",
        },
        {
          id: "oven",
          code: "4B",
          title: "Oven (Dry Heat Sterilization & Depyrogenation)",
          contextLabel: "Konteks & Tantangan",
          context:
            "Pada fasilitas steril, satu unit oven sering digunakan untuk dua kebutuhan berbeda: sterilisasi wadah atau ampul saja, serta depirogenasi agar bebas pirogen (endotoksin).",
          strategyLabel: "Konfigurasi & Strategi Pengujian",
          points: [
            {
              label: "Mode Sterilisasi (170–180 °C, 60 menit)",
              text: "Diverifikasi melalui pemetaan suhu dan penempatan Biological Indicator (BI) yang sesuai untuk panas kering.",
            },
            {
              label: "Mode Depirogenasi (≥ 250 °C, 60 menit)",
              text: "Membutuhkan suhu jauh lebih tinggi dan diverifikasi menggunakan sampel endotoksin (Endotoxin Indicator) untuk memastikan efektivitas reduksi pirogen.",
            },
            {
              label: "Tahapan Uji",
              text: "Mencakup Empty Chamber Distribution, Loaded Chamber Distribution, dan Heat Penetration Test pada masing-masing konfigurasi muatan.",
            },
          ],
          diagramCaption:
            "Dua jalur kualifikasi pada Dry Heat Oven: Mode Sterilisasi (BI) dan Mode Depirogenasi (Endotoksin).",
        },
        {
          id: "tunnel",
          code: "4C",
          title: "Depyrogenation Tunnel (Inline Washing & Depyrogenation)",
          contextLabel: "Konteks & Tantangan",
          context:
            "Berbeda dengan autoclave dan oven yang bersifat batch, tunnel bekerja secara kontinu dan terhubung langsung (inline) dengan mesin pencucian wadah (misalnya ampul). Keberhasilan depirogenasi bergantung pada keseimbangan suhu puncak dan waktu tinggal (residence time) wadah di dalam zona panas.",
          strategyLabel: "Konfigurasi & Strategi Pengujian",
          points: [
            {
              label: "Alur Proses",
              text: "Ampul melewati proses pencucian awal, langsung masuk ke tunnel bersuhu ~300 °C dengan waktu pemaparan panas sekitar 10 menit sebelum menuju zona pendinginan dan area aseptik.",
            },
            {
              label: "Fokus Kualifikasi",
              text: "Memastikan kestabilan suhu di zona panas sepanjang lebar dan panjang jalur conveyor, kesesuaian waktu pemaparan dengan kecepatan sabuk (belt speed), serta verifikasi menggunakan sampel endotoksin.",
            },
          ],
          diagramCaption:
            "Alur kontinu pada Depyrogenation Tunnel dengan termokopel berjalan (travelling TC) dan sampel Endotoxin Indicator.",
        },
      ],
    },
    impact: {
      eyebrow: "HASIL & DAMPAK",
      title: "Nilai Tambah & Standar Mutu",
      items: [
        {
          title: "Protokol Berbasis Risiko Nyata",
          description:
            "Konfigurasi pengujian selaras dengan beban aktual pengguna, sehingga mencegah pengujian berulang yang tidak perlu dan celah validasi.",
        },
        {
          title: "Keterlacakan Data Termal",
          description:
            "Identifikasi cold spot dan penempatan sensor yang terstruktur memudahkan evaluasi deviasi serta audit mutu (CPOB/GMP).",
        },
        {
          title: "Kesiapan Operasional Aseptik",
          description:
            "Memastikan kesiapan peralatan sterilisasi dan depirogenasi sebelum mendukung produksi rutin atau simulasi Media Fill.",
        },
      ],
    },
    nextNav: {
      eyebrow: "NAVIGASI STUDI KASUS",
      ctaLabel: "Lanjut ke Studi Kasus Berikutnya →",
      nextTitle: "Media Fill (Aseptic Process Simulation)",
      comingSoonBadge: "Segera Hadir",
      backAllProjects: "Kembali ke Semua Proyek",
    },
  },

  en: {
    backToPortfolio: "Back to Portfolio",
    downloadCv: "Download CV (EN)",
    kicker: "Validation Case Study • Sterile Manufacturing & QC",
    title: "Thermal Sterilization & Depyrogenation Process Validation",
    subtitle:
      "Performance Qualification (PQ) protocol design, empty and loaded chamber thermal mapping, heat penetration testing, and Biological Indicator (BI) and endotoxin verification across Autoclaves, Dry Heat Ovens, and Depyrogenation Tunnels.",
    metadata: {
      equipmentLabel: "Equipment",
      equipmentValue:
        "Autoclave (Moist Heat) • Oven (Dry Heat) • Depyrogenation Tunnel (Inline)",
      roleLabel: "Role",
      roleValue:
        "PQ Protocol Authoring • Load Configuration & Sensor Placement Design • Execution & Data Evaluation • Validation Reporting",
      regulatoryLabel: "Regulatory Focus",
      regulatoryValue:
        "GMP / CPOB • Thermal Mapping • Heat Penetration • BI & Endotoxin Challenge",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "Every sterilization and depyrogenation unit exhibits distinct heat-transfer behavior and actual usage profiles. This case study summarizes my systematic approach to separating cycle configurations based on worst-case loads, mapping empty and loaded chamber thermal distribution, and verifying process efficacy through biological and endotoxin challenges.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "Cycle separation (liquid media vs. equipment, sterilization vs. depyrogenation) aligned directly with worst-case production loads.",
        "Staggered thermocouple placement maps natural cold spots systematically from empty chamber through load-core heat penetration.",
        "Biological Indicator (BI) and Endotoxin Indicator verification confirm operational readiness prior to sterile manufacturing and Media Fill.",
      ],
    },
    methodology: {
      eyebrow: "VALIDATION APPROACH & WORKFLOW",
      title: "Performance Qualification (PQ) Methodology",
      description:
        "Before testing begins, protocols are designed around actual production usage rather than default vendor specifications alone.",
      steps: [
        {
          number: "01",
          title: "User Load Mapping",
          description:
            "Cataloging every routine load type, such as liquid media, production equipment or empty glassware, and ampoules, then grouping them into relevant worst-case cycle configurations.",
        },
        {
          number: "02",
          title: "Empty Chamber Distribution",
          description:
            "Placing calibrated thermocouple sensors evenly in a non-aligned (staggered) layout across the chamber to evaluate temperature uniformity and locate natural cold spots.",
        },
        {
          number: "03",
          title: "Loaded Chamber Distribution",
          description:
            "Re-evaluating heat flow patterns with actual production loads inside the chamber to verify whether load mass impedes steam or hot-air circulation.",
        },
        {
          number: "04",
          title: "Heat Penetration & Challenge Test",
          description:
            "Positioning probes inside the coldest load cores alongside Biological Indicators (BI) or Endotoxin Indicators to demonstrate sterilization lethality or pyrogen reduction.",
        },
      ],
    },
    matrix: {
      eyebrow: "EQUIPMENT COMPARISON MATRIX",
      title: "Configuration & Verification Method Summary",
      headers: {
        parameter: "Technical Parameter",
        autoclave: "Autoclave (Moist Heat)",
        oven: "Dry Heat Oven",
        tunnel: "Depyrogenation Tunnel (Inline)",
      },
      rows: [
        {
          parameter: "Process Objective",
          autoclave: ["Sterilization of liquid media & equipment/containers"],
          oven: ["Sterilization only or sterilization + depyrogenation"],
          tunnel: [
            "Inline washing → drying → continuous depyrogenation",
          ],
        },
        {
          parameter: "Typical Configuration",
          autoclave: [
            "Media: ~121 °C / 15 min",
            "Equipment: ~121 °C / 20 min",
          ],
          oven: [
            "Sterilization: ~170–180 °C / 60 min",
            "Depyrogenation: ≥ 250 °C / 60 min",
          ],
          tunnel: ["Depyrogenation: ~300 °C / ~10 min heat exposure"],
        },
        {
          parameter: "Mapping Stages",
          autoclave: [
            "Empty chamber, loaded distribution & heat penetration",
          ],
          oven: ["Empty chamber, loaded distribution & heat penetration"],
          tunnel: [
            "Temperature profile along heating zone based on conveyor speed",
          ],
        },
        {
          parameter: "Biological / Chemical Challenge",
          autoclave: ["Biological Indicator (BI) per cycle requirement"],
          oven: ["Sterilization: BI", "Depyrogenation: Endotoxin Samples"],
          tunnel: ["Endotoxin Indicator samples (pyrogen reduction evaluation)"],
        },
      ],
    },
    deepDive: {
      eyebrow: "EQUIPMENT DEEP DIVE",
      title: "Testing Strategy & Sensor Configuration",
      items: [
        {
          id: "autoclave",
          code: "4A",
          title: "Autoclave (Moist Heat Sterilization)",
          contextLabel: "Context & Challenge",
          context:
            "Moist-heat sterilization requires cycle separation because liquid media require different heating and cooling profiles compared to wrapped equipment or empty glassware.",
          strategyLabel: "Configuration & Testing Strategy",
          points: [
            {
              label: "Media Load Configuration (121 °C, 15 min)",
              text: "Focused on ensuring heat penetrates the core of the largest liquid volume without degrading media stability.",
            },
            {
              label: "Equipment Load Configuration (121 °C, 20 min)",
              text: "Focused on ensuring saturated steam reaches every surface and internal cavity of wrapped equipment.",
            },
            {
              label: "Testing Sequence",
              text: "Executed sequentially from Empty Chamber Distribution and Loaded Chamber Distribution to Heat Penetration Testing.",
            },
            {
              label: "Final Verification",
              text: "Biological Indicator (BI) placement at the verified cold spots identified from thermocouple data.",
            },
          ],
          diagramCaption:
            "Staggered (non-aligned) thermocouple (TC) and Biological Indicator (BI) placement schematic across a tiered vertical Autoclave.",
        },
        {
          id: "oven",
          code: "4B",
          title: "Oven (Dry Heat Sterilization & Depyrogenation)",
          contextLabel: "Context & Challenge",
          context:
            "In sterile facilities, a single dry-heat oven often serves two distinct purposes: sterilizing container or ampoule loads, and depyrogenating them to remove pyrogens (endotoxins).",
          strategyLabel: "Configuration & Testing Strategy",
          points: [
            {
              label: "Sterilization Mode (170–180 °C, 60 min)",
              text: "Verified via thermal mapping and dry-heat Biological Indicator (BI) placement.",
            },
            {
              label: "Depyrogenation Mode (≥ 250 °C, 60 min)",
              text: "Requires substantially higher temperatures and is verified using Endotoxin Indicator samples to demonstrate pyrogen reduction.",
            },
            {
              label: "Testing Sequence",
              text: "Covers Empty Chamber Distribution, Loaded Chamber Distribution, and Heat Penetration Testing for each load configuration.",
            },
          ],
          diagramCaption:
            "Dual qualification pathways inside a Dry Heat Oven: Sterilization Mode (BI) vs. Depyrogenation Mode (Endotoxin).",
        },
        {
          id: "tunnel",
          code: "4C",
          title: "Depyrogenation Tunnel (Inline Washing & Depyrogenation)",
          contextLabel: "Context & Challenge",
          context:
            "Unlike batch autoclaves and ovens, tunnels operate continuously inline with container washing machines (e.g., ampoules). Depyrogenation efficacy depends on balancing peak temperature with container residence time inside the heating zone.",
          strategyLabel: "Configuration & Testing Strategy",
          points: [
            {
              label: "Process Flow",
              text: "Ampoules pass through initial washing and enter the ~300 °C heating tunnel directly for approximately 10 minutes of heat exposure before entering the cooling zone and aseptic area.",
            },
            {
              label: "Qualification Focus",
              text: "Verifying heating-zone temperature stability across belt width and length, aligning exposure duration with conveyor belt speed, and validating pyrogen reduction with endotoxin samples.",
            },
          ],
          diagramCaption:
            "Continuous left-to-right Depyrogenation Tunnel flow showing travelling thermocouple (TC) paths and Endotoxin Indicator placement.",
        },
      ],
    },
    impact: {
      eyebrow: "OUTCOMES & IMPACT",
      title: "Value Delivered & Quality Standards",
      items: [
        {
          title: "Risk-Based Real-World Protocols",
          description:
            "Testing configurations align with actual user loads, preventing both unnecessary repeat runs and validation blind spots.",
        },
        {
          title: "Thermal Data Traceability",
          description:
            "Structured cold-spot identification and sensor placement streamline deviation investigations and GMP quality audits.",
        },
        {
          title: "Aseptic Operational Readiness",
          description:
            "Verifies sterilization and depyrogenation equipment reliability prior to routine production and Media Fill simulations.",
        },
      ],
    },
    nextNav: {
      eyebrow: "CASE STUDY NAVIGATION",
      ctaLabel: "Continue to Next Case Study →",
      nextTitle: "Media Fill (Aseptic Process Simulation)",
      comingSoonBadge: "Coming Soon",
      backAllProjects: "Back to All Projects",
    },
  },
};
