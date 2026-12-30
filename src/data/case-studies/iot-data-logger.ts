import type { Language } from "@/context/LanguageContext";

export interface IotWorkflowStep {
  number: string;
  title: string;
  tag: string;
  description: string;
}

export interface IotBenefitPoint {
  title: string;
  description: string;
}

export interface IotGxpItem {
  title: string;
  description: string;
}

export interface IotDataLoggerStudyCopy {
  backToPortfolio: string;
  downloadCv: string;
  kicker: string;
  title: string;
  subtitle: string;
  metadata: {
    statusLabel: string;
    statusValue: string;
    roleLabel: string;
    roleValue: string;
    componentsLabel: string;
    componentsValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: IotWorkflowStep[];
  };
  valueSection: {
    eyebrow: string;
    title: string;
    leftBadge: string;
    leftTitle: string;
    leftPoints: IotBenefitPoint[];
    rightBadge: string;
    rightTitle: string;
    rightIntro: string;
    rightSummary: string;
    rightChecklist: IotGxpItem[];
  };
  visuals: {
    eyebrow: string;
    title: string;
    subtitle: string;
    diagram1Title: string;
    diagram1Caption: string;
    diagram2Title: string;
    diagram2Caption: string;
  };
  footerNav: {
    eyebrow: string;
    ctaLabel: string;
    backAllStudies: string;
  };
}

export const IOT_DATA_LOGGER_STUDY: Record<Language, IotDataLoggerStudyCopy> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker: "Karya & Prototipe • IoT, Informatics & Pharmaceutical Utility",
    title: "Prototipe IoT Data Logger Suhu Gudang",
    subtitle:
      "Perancangan sistem pemantau suhu berbasis mikrokontroler ESP32 dan sensor DS18B20 yang terintegrasi ke database cloud untuk menekan biaya pengadaan serta memudahkan monitoring real-time.",
    metadata: {
      statusLabel: "Status",
      statusValue: "Prototipe Fungsional (Proof of Concept Berhasil)",
      roleLabel: "Peran",
      roleValue:
        "Perancang Arsitektur Hardware-Software & Pemrogram (Arduino IDE)",
      componentsLabel: "Komponen Utama",
      componentsValue:
        "ESP32 • Sensor DS18B20 • Wi-Fi • Cloud Database (Supabase / Neon / Firebase) • Web Dashboard",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Pengadaan temperature data logger komersial beserta biaya langganan platform cloud sering kali memakan anggaran besar bagi fasilitas farmasi, terutama untuk pemantauan banyak titik gudang. Prototipe ini dirancang sebagai alternatif efisien yang mampu membaca suhu secara berkala, mengirimkannya langsung ke cloud, dan menampilkannya melalui dashboard terpusat selama tersedia koneksi Wi-Fi dan sumber daya listrik maupun baterai.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Membuktikan kelayakan teknis (Proof of Concept) pemantauan suhu gudang berbasis ESP32 dan sensor DS18B20 yang terkoneksi ke cloud database secara real-time.",
        "Menawarkan arsitektur modular dan hemat biaya dengan dukungan catu daya listrik maupun baterai untuk fleksibilitas penempatan titik ukur.",
        "Memetakan secara realistis prasyarat kesiapan GxP (kalibrasi tertelusur, local buffering ALCOA+, alarm excursion, dan kualifikasi) sebelum adopsi resmi di fasilitas farmasi.",
      ],
    },
    workflow: {
      eyebrow: "ARSITEKTUR & ALUR KERJA SISTEM",
      title: "Alur Data 4 Tahap: Dari Sensor hingga Dashboard",
      subtitle:
        "Rangkaian pemrosesan data suhu yang sederhana dan terstruktur dari pembacaan fisik di area gudang hingga pemantauan jarak jauh.",
      steps: [
        {
          number: "01",
          tag: "Akuisisi Data",
          title: "Sensor DS18B20",
          description:
            "Sensor suhu digital DS18B20 (protokol 1-Wire) membaca kondisi suhu lingkungan secara periodik sesuai interval waktu yang dikonfigurasi.",
        },
        {
          number: "02",
          tag: "Pemrosesan & Konektivitas",
          title: "ESP32 (Arduino IDE)",
          description:
            "Mikrokontroler ESP32 mengolah data pembacaan dan mengirimkannya secara otomatis melalui jaringan Wi-Fi, dengan dukungan daya listrik langsung maupun baterai portabel.",
        },
        {
          number: "03",
          tag: "Penyimpanan Terpusat",
          title: "Cloud Database",
          description:
            "Data suhu terekam secara terstruktur ke dalam basis data cloud modern (seperti Supabase, Neon, atau Firebase) agar riwayat pemantauan mudah diakses dan tidak hilang.",
        },
        {
          number: "04",
          tag: "Visualisasi",
          title: "Web Dashboard",
          description:
            "Antarmuka dashboard menampilkan tren suhu, riwayat log, dan memudahkan pemantauan kondisi gudang dari jarak jauh secara real-time.",
        },
      ],
    },
    valueSection: {
      eyebrow: "NILAI TAMBAH & PERSPEKTIF VALIDASI",
      title: "Efisiensi Rekayasa IoT Berpadu dengan Kematangan Regulasi GxP",
      leftBadge: "EFISIENSI & KEUNGGULAN TEKNIS",
      leftTitle: "Mengapa Arsitektur Mandiri Ini Relevan",
      leftPoints: [
        {
          title: "Efisiensi Anggaran",
          description:
            "Memanfaatkan komponen perangkat keras dan ekosistem cloud yang terjangkau sebagai alternatif hemat biaya dibanding perangkat proprietary.",
        },
        {
          title: "Fleksibel & Modular",
          description:
            "Interval perekaman, jumlah titik sensor, hingga tampilan dashboard dapat disesuaikan dengan kebutuhan spesifik masing-masing area penyimpanan.",
        },
        {
          title: "Siap Skalabilitas",
          description:
            "Mendukung penambahan baterai agar tetap beroperasi di area yang sulit dijangkau sumber listrik atau saat terjadi gangguan daya sementara.",
        },
      ],
      rightBadge: "SUDUT PANDANG VALIDATION ENGINEER",
      rightTitle: "Catatan Kesiapan GxP / Farmasi",
      rightIntro:
        "Prototipe ini telah berhasil diuji secara fungsional untuk pembacaan dan pengiriman data real-time. Namun sebelum diadopsi secara resmi di gudang farmasi teregulasi, diperlukan tahapan pematangan kepatuhan berikut:",
      rightSummary:
        "Pendekatan ini memastikan inovasi IoT tetap mematuhi prinsip integritas data dan standar CPOB/GMP saat naik dari tahap prototipe ke sistem produksi.",
      rightChecklist: [
        {
          title: "Kalibrasi Sensor Tertelusur (Traceable Calibration)",
          description:
            "Setiap probe sensor DS18B20 wajib dikalibrasi terhadap standar tertelusur pada rentang suhu penyimpanan gudang untuk memastikan akurasi pembacaan.",
        },
        {
          title: "Penyimpanan Lokal (Local Buffering / ALCOA+)",
          description:
            "Menambahkan memori cadangan lokal agar pembacaan tetap tersimpan saat Wi-Fi terputus lalu tersinkronisasi otomatis tanpa celah data.",
        },
        {
          title: "Sistem Alarm Otomatis (Excursion Alert)",
          description:
            "Notifikasi otomatis saat suhu melewati batas spesifikasi agar tim gudang dan QA dapat mengambil tindakan korektif lebih cepat.",
        },
        {
          title: "Dokumentasi Kualifikasi & Keamanan Akses",
          description:
            "Penyusunan protokol kualifikasi, kontrol hak akses pengguna, dan pencatatan perubahan konfigurasi sesuai ekspektasi audit.",
        },
      ],
    },
    visuals: {
      eyebrow: "DOKUMENTASI & DIAGRAM PROTOTIPE",
      title: "Blok Arsitektur & Ilustrasi Telemetri Prototipe",
      subtitle:
        "Visualisasi alur perangkat keras hingga cloud serta gambaran rangkaian ESP32-DS18B20 dan profil grafik suhu gudang hasil perekaman.",
      diagram1Title: "Diagram Blok Arsitektur Sistem",
      diagram1Caption:
        "Alur terpadu dari sensor industri DS18B20, pemrosesan ESP32 (kode Arduino IDE dengan Wi-Fi dan opsi baterai), penyimpanan Cloud Database (Supabase, Neon, atau Firebase), hingga Monitoring Dashboard.",
      diagram2Title: "Skema Rangkaian Prototipe & Simulasi Grafik Suhu",
      diagram2Caption:
        "Representasi susunan rangkaian ESP32 + modul DS18B20 beserta tampilan contoh kurva perekaman suhu gudang terhadap batas operasional 20 sampai 25 °C (siap dilengkapi foto rangkaian fisik atau tangkapan Wokwi).",
    },
    footerNav: {
      eyebrow: "EKSPLORASI PORTOFOLIO",
      ctaLabel: "Lihat Proyek & Studi Kasus Lainnya",
      backAllStudies: "Kembali ke Daftar Studi Kasus",
    },
  },

  en: {
    backToPortfolio: "Back to Portfolio",
    downloadCv: "Download CV (EN)",
    kicker: "Prototype & Engineering • IoT, Informatics & Pharmaceutical Utility",
    title: "Warehouse Temperature IoT Data Logger Prototype",
    subtitle:
      "Designing a temperature monitoring system built on ESP32 microcontrollers and industrial DS18B20 sensors integrated with cloud databases to lower procurement cost and enable real-time visibility.",
    metadata: {
      statusLabel: "Status",
      statusValue: "Functional Prototype (Verified Proof of Concept)",
      roleLabel: "Role",
      roleValue:
        "Hardware-Software Architect & Firmware Programmer (Arduino IDE)",
      componentsLabel: "Core Stack",
      componentsValue:
        "ESP32 • DS18B20 Sensor • Wi-Fi • Cloud Database (Supabase / Neon / Firebase) • Web Dashboard",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "Commercial temperature data loggers and recurring cloud platform subscriptions often require substantial budgets in pharmaceutical facilities, especially across multi-point warehouse storage. This prototype was designed as a cost-efficient alternative capable of reading temperatures periodically, transmitting data directly to a cloud database, and visualizing trends on a centralized web dashboard wherever Wi-Fi and AC or battery power are available.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "Validated a functional Proof of Concept for real-time warehouse temperature acquisition and cloud logging using ESP32 and industrial DS18B20 sensors.",
        "Established a modular, budget-friendly architecture supporting AC mains or portable battery power for flexible multi-point deployment.",
        "Defined realistic GxP readiness prerequisites (traceable calibration, ALCOA+ local buffering, excursion alerts, and qualification) required before regulated pharmaceutical adoption.",
      ],
    },
    workflow: {
      eyebrow: "SYSTEM ARCHITECTURE & WORKFLOW",
      title: "4-Stage Data Flow: From Sensor to Web Dashboard",
      subtitle:
        "A clean end-to-end telemetry pipeline connecting physical warehouse temperature sensing with centralized remote monitoring.",
      steps: [
        {
          number: "01",
          tag: "Data Acquisition",
          title: "DS18B20 Sensor",
          description:
            "An industrial DS18B20 temperature probe reads ambient storage conditions periodically at configurable sampling intervals.",
        },
        {
          number: "02",
          tag: "Processing & Connectivity",
          title: "ESP32 (Arduino IDE)",
          description:
            "An ESP32 microcontroller programmed in Arduino IDE processes readings and transmits them over Wi-Fi, powered by AC mains or portable battery backup.",
        },
        {
          number: "03",
          tag: "Centralized Storage",
          title: "Cloud Database",
          description:
            "Temperature logs are written in structured form to a modern cloud database (such as Supabase, Neon, or Firebase) so historical records remain accessible and durable.",
        },
        {
          number: "04",
          tag: "Visualization",
          title: "Web Dashboard",
          description:
            "A centralized web interface plots temperature trends and historical logs to streamline remote warehouse condition monitoring.",
        },
      ],
    },
    valueSection: {
      eyebrow: "VALUE PROPOSITION & VALIDATION PERSPECTIVE",
      title: "IoT Engineering Efficiency Paired with GxP Regulatory Maturity",
      leftBadge: "EFFICIENCY & TECHNICAL ADVANTAGES",
      leftTitle: "Why This Modular Architecture Matters",
      leftPoints: [
        {
          title: "Budget Efficiency",
          description:
            "Leverages accessible hardware components and modern cloud databases as a cost-effective alternative to proprietary logging ecosystems.",
        },
        {
          title: "Flexible & Modular",
          description:
            "Sampling intervals, sensor point counts, and dashboard views can be tailored to each storage zone's operational needs.",
        },
        {
          title: "Scalable Power Options",
          description:
            "Supports battery power integration to maintain operation in areas with limited outlets or during temporary power interruptions.",
        },
      ],
      rightBadge: "VALIDATION ENGINEER PERSPECTIVE",
      rightTitle: "GxP / Pharmaceutical Readiness Notes",
      rightIntro:
        "This prototype has been functionally verified for real-time reading and cloud transmission. Prior to formal deployment in a regulated pharmaceutical warehouse, the following GxP readiness steps are required:",
      rightSummary:
        "This perspective ensures IoT innovation remains aligned with data integrity expectations and GMP standards when transitioning from prototype to regulated operations.",
      rightChecklist: [
        {
          title: "Traceable Sensor Calibration",
          description:
            "Each DS18B20 digital temperature probe must be calibrated against traceable reference standards across the target storage temperature range.",
        },
        {
          title: "Local Buffering (ALCOA+ Data Integrity)",
          description:
            "Adding onboard non-volatile storage ensures readings are buffered during Wi-Fi outages and synced automatically with zero data gaps.",
        },
        {
          title: "Automated Excursion Alerts",
          description:
            "Real-time alarm notifications when readings approach or breach specification limits so warehouse and QA teams can respond promptly.",
        },
        {
          title: "Qualification & Access Security",
          description:
            "Formal qualification protocols, role-based access control, and configuration change tracking aligned with audit expectations.",
        },
      ],
    },
    visuals: {
      eyebrow: "PROTOTYPE DOCUMENTATION & DIAGRAMS",
      title: "System Block Architecture & Telemetry Visuals",
      subtitle:
        "Technical block diagram from hardware to cloud alongside the ESP32-DS18B20 wiring layout and simulated warehouse temperature logging curve.",
      diagram1Title: "System Architecture Block Diagram",
      diagram1Caption:
        "End-to-end flow connecting the industrial DS18B20 sensor, ESP32 processing (Arduino firmware with Wi-Fi and battery support), Cloud Database (Supabase, Neon, or Firebase), and Web Monitoring Dashboard.",
      diagram2Title: "Prototype Circuit Schematic & Temperature Curve Simulation",
      diagram2Caption:
        "Technical overview of the ESP32 + DS18B20 interface paired with an example warehouse temperature monitoring profile against a 20 to 25 °C operating band (ready to pair with bench photos or Wokwi captures).",
    },
    footerNav: {
      eyebrow: "EXPLORE PORTFOLIO",
      ctaLabel: "Explore Other Projects & Case Studies",
      backAllStudies: "Back to Case Studies",
    },
  },
};
