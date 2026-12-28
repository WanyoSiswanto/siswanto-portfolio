export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
  sublabel: string;
  icon: "Award" | "Building2" | "ShieldCheck" | "Cpu";
}

export interface ExpertiseCard {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  icon: "Wrench" | "Flame" | "ClipboardCheck" | "Database";
}

export interface WorkHighlightItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  type: "project" | "career" | "education";
  overview: string;
  details: string[];
  tags: string[];
  disclaimer?: string;
  externalLink?: {
    label: string;
    href: string;
  };
  linkedInTopics?: {
    title: string;
    topic: string;
    summary: string;
  }[];
}

export const PROFILE = {
  name: "Siswanto",
  title: "Validation & Qualification Specialist",
  heroBadge: "GMP & CSV SPECIALIST",
  location: "Cisarua, Kabupaten Bandung Barat",
  locationShort: "Cisarua — Bandung Barat",
  locationNote: "Dekat area Padalarang",
  phoneRaw: "081214625570",
  phoneDisplay: "0812-1462-5570",
  phoneHref: "tel:+6281214625570",
  whatsappHref:
    "https://wa.me/6281214625570?text=Halo%20Pak%20Siswanto%2C%20saya%20menghubungi%20melalui%20website%20portofolio%20Anda.",
  email: "wanyosiswanto@gmail.com",
  emailHref: "mailto:wanyosiswanto@gmail.com",
  linkedinDisplay: "linkedin.com/in/wanyosiswanto",
  linkedinHref: "https://www.linkedin.com/in/wanyosiswanto",
  linkedinActivityHref: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
  cvHref: "/cv-siswanto.pdf",
  heroImage: "/images/siswanto-hero.png",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

export const HERO_STATS: HeroStat[] = [
  {
    value: "12+",
    label: "Tahun Pengalaman",
    sublabel: "Industri farmasi GMP sejak 2014",
    icon: "Award",
  },
  {
    value: "3",
    label: "Perusahaan Farmasi",
    sublabel: "Holi Pharma · Meprofarm · Rohto",
    icon: "Building2",
  },
  {
    value: "IQ/OQ/PQ",
    label: "& Sterilisasi",
    sublabel: "Media Fill, HVAC, HEPA & CSV",
    icon: "ShieldCheck",
  },
  {
    value: "S1 Informatika",
    label: "& Data",
    sublabel: "UNIKOM · SQL, Python, Power BI",
    icon: "Cpu",
  },
];

export const ABOUT_FACTS = [
  {
    label: "Pendidikan Formal",
    value: "S1 Teknik Informatika UNIKOM (Nov 2025) · SMK Chemica Bandung (Analis Kimia)",
  },
  {
    label: "Pelatihan Data",
    value: "Data Analyst Course — Refocus Academy Digital (Jun–Sep 2023)",
  },
  {
    label: "Kemampuan Bahasa",
    value: "Indonesia (Native) · Inggris (Pasif — membaca dokumen teknis & regulasi)",
  },
  {
    label: "Kesiapan Kerja",
    value: "Cisarua, Bandung Barat (dekat Padalarang) · SIM A & C · Tidak Merokok",
  },
];

export const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    id: "equipment-utility",
    number: "01",
    category: "FACILITY & EQUIPMENT",
    title: "Equipment & Utility Qualification",
    summary:
      "Pelaksanaan dan koordinasi kualifikasi penuh peralatan produksi, laboratorium, serta sarana penunjang kritis agar setiap sistem beroperasi sesuai batas spesifikasi GMP.",
    highlights: [
      "Eksekusi IQ, OQ, PQ mesin produksi (Capsule Filling, Tablet Press, Blister, Stripping Machine)",
      "Kualifikasi HVAC, Cleanroom, Compressed Air System, HEPA Integrity, Differential Pressure (DP) & Airflow",
      "Airflow Visualization (Smoke Study), FAT/SAT vendor, pembacaan dasar P&ID & wiring diagram",
    ],
    tags: ["IQ / OQ / PQ", "HVAC & HEPA", "DP & Airflow", "Smoke Study", "FAT / SAT"],
    icon: "Wrench",
  },
  {
    id: "sterilization-lab",
    number: "02",
    category: "STERILE & LABORATORY",
    title: "Sterilization & Lab Evaluation",
    summary:
      "Evaluasi presisi pengujian termal dan pengujian pendukung laboratorium untuk menjamin keamanan proses sterilisasi dan keandalan instrumen ukur.",
    highlights: [
      "Temperature Distribution & Heat Penetration Test pada Autoclave, Oven, Climatic Chamber & Incubator",
      "Evaluasi Biological Indicator (BI), Endotoxin Test, serta dukungan Sterilization Validation (Media Fill)",
      "Kualifikasi & verifikasi instrumen lab (Particle Counter, Dissolution Tester, Microbial Air Sampler)",
    ],
    tags: ["Temperature Mapping", "Heat Penetration", "Biological Indicator", "Endotoxin", "Media Fill"],
    icon: "Flame",
  },
  {
    id: "quality-deviation",
    number: "03",
    category: "GMP GOVERNANCE",
    title: "Quality System & Deviation",
    summary:
      "Pengelolaan dokumentasi sistem mutu yang sistematis, analisis akar masalah penyimpangan, dan koordinasi lintas fungsi agar seluruh target validasi selesai tepat waktu.",
    highlights: [
      "Penyusunan & peninjauan protokol pengujian, laporan kualifikasi, laporan validasi, dan evaluasi sertifikat kalibrasi",
      "Analisis akar permasalahan teknis penyimpangan serta koordinasi tindak lanjut perbaikan bersama QA, Engineering & vendor",
      "Pengelolaan jadwal kualifikasi bulanan, pemantauan progres, dan arahan operasional kepada operator",
    ],
    tags: ["Protokol & Laporan", "Root Cause Analysis", "Vendor & QA", "Calibration Control"],
    icon: "ClipboardCheck",
  },
  {
    id: "digital-validation",
    number: "04",
    category: "CSV & ANALYTICS",
    title: "Digital Validation & Data",
    summary:
      "Memadukan pemahaman kepatuhan regulasi sistem terkomputerisasi dengan kemampuan rekayasa web dan pengolahan data untuk pemantauan validasi yang terukur.",
    highlights: [
      "Dukungan Computer System Validation (CSV) serta perancangan sistem monitoring mengacu prinsip 21 CFR Part 11 & GAMP 5",
      "Pengolahan & pembersihan data pengukuran validasi menggunakan Microsoft Excel, SQL, dan Python",
      "Visualisasi tren data kalibrasi, temperature mapping, dan kepatuhan jadwal melalui dashboard Power BI",
    ],
    tags: ["21 CFR Part 11", "GAMP 5", "SQL & Python", "Power BI", "Excel"],
    icon: "Database",
  },
];

export const WORK_HIGHLIGHTS: WorkHighlightItem[] = [
  {
    id: "web-monitoring-validasi",
    index: "01",
    title: "Web App Monitoring Kualifikasi & Validasi",
    subtitle: "Inisiatif Digitalisasi Pemantauan Aset, Kalibrasi & Jadwal Validasi",
    category: "IT & GMP Compliance",
    period: "2026",
    type: "project",
    overview:
      "Aplikasi berbasis web yang dirancang sebagai inisiatif pribadi untuk memusatkan pemantauan pelaksanaan kualifikasi peralatan, kualifikasi sarana penunjang, status kalibrasi instrumen, dan jadwal rekualifikasi farmasi secara terstruktur.",
    details: [
      "Dashboard pemantauan jatuh tempo kualifikasi periodik peralatan produksi, sarana penunjang (HVAC/utility), dan jadwal kalibrasi instrumen.",
      "Perancangan alur autentikasi, pembagian peran pengguna (Role-Based Access), dan pencatatan jejak perubahan (audit trail) yang mengacu pada prinsip 21 CFR Part 11 & GAMP 5.",
      "Pelacakan status dokumen protokol/laporan serta tindak lanjut penyimpangan untuk meminimalkan keterlambatan jadwal validasi.",
      "Dibangun dengan memadukan kebutuhan praktis praktisi validasi lapangan dan kompetensi S1 Teknik Informatika UNIKOM.",
    ],
    tags: ["21 CFR Part 11 (Prinsip)", "GAMP 5", "Audit Trail Design", "Web Monitoring", "SQL"],
    disclaimer:
      "Catatan Transparansi: Sistem ini merupakan purwarupa dan rancangan inisiatif pribadi yang dibangun dengan mengacu pada prinsip kepatuhan 21 CFR Part 11 dan GAMP 5 sebagai eksplorasi digitalisasi validasi — tidak mengklaim telah melalui atau lulus audit regulasi resmi.",
  },
  {
    id: "pt-holi-pharma",
    index: "02",
    title: "PT Holi Pharma — Qualification Staff",
    subtitle: "Kualifikasi Peralatan Farmasi, Dokumentasi Mutu & Koordinasi GMP",
    category: "Pharmaceutical Industry",
    period: "Des 2025 – Sekarang",
    type: "career",
    overview:
      "Bertanggung jawab memastikan seluruh persyaratan pelaksanaan kegiatan kualifikasi dan validasi peralatan farmasi terpenuhi secara akurat sesuai prosedur, protokol, dan ketentuan GMP yang berlaku.",
    details: [
      "Melaksanakan dan mengoordinasikan kegiatan Installation Qualification (IQ), Operational Qualification (OQ), dan Performance Qualification (PQ) pada peralatan farmasi.",
      "Memastikan kelengkapan dokumentasi mutu, pelaksanaan pengujian teknis, evaluasi hasil pengukuran, serta penyusunan laporan kualifikasi secara akurat.",
      "Memantau progres pelaksanaan kegiatan kualifikasi agar selaras dengan rencana kerja dan tenggat jadwal yang telah ditetapkan.",
      "Berkoordinasi aktif lintas departemen bersama Quality Assurance (QA), Produksi, dan Engineering guna memastikan kelancaran dan kepatuhan kegiatan kualifikasi.",
    ],
    tags: ["IQ / OQ / PQ", "GMP Compliance", "Quality Documentation", "Cross-Functional QA"],
  },
  {
    id: "pt-meprofarm",
    index: "03",
    title: "PT Meprofarm — Qualification Staff",
    subtitle: "6+ Tahun Kualifikasi Peralatan, Process Validation, CSV & Evaluasi Teknis",
    category: "Pharmaceutical Industry",
    period: "Mei 2019 – Nov 2025",
    type: "career",
    overview:
      "Mengawal siklus penuh kualifikasi peralatan produksi, laboratorium, dan sarana penunjang farmasi serta mendukung Process Validation, Computer System Validation (CSV), kalibrasi, dan investigasi deviasi teknis selama lebih dari 6 tahun.",
    details: [
      "Bertanggung jawab atas pelaksanaan IQ, OQ, dan PQ untuk peralatan produksi (Capsule Filling, Tablet Press, Blister, Stripping Machine), peralatan laboratorium, dan sarana penunjang sesuai standar GMP.",
      "Mendukung kegiatan Process Validation dan Computer System Validation (CSV) serta memastikan kesesuaian parameter operasional terhadap kriteria keberterimaan.",
      "Menyusun dan meninjau protokol pengujian, laporan hasil pengujian, serta dokumentasi kualifikasi dan kalibrasi sesuai tata kelola Quality System.",
      "Melaksanakan pengujian teknis (temperature mapping, heat penetration, pengujian laboratorium pendukung) serta mengevaluasi hasil pengukuran secara menyeluruh.",
      "Menganalisis akar permasalahan teknis, mengoordinasikan tindak lanjut perbaikan bersama Engineering dan vendor hingga terverifikasi efektif.",
      "Mengelola jadwal kegiatan kualifikasi bulanan, membantu kalibrasi instrumen serta evaluasi sertifikat eksternal, dan memberi arahan operasional kepada operator di area kerja.",
    ],
    tags: ["IQ / OQ / PQ", "Process Validation", "CSV", "Temperature Mapping", "FAT / SAT", "Calibration"],
  },
  {
    id: "pt-rohto",
    index: "04",
    title: "PT Rohto Laboratories Indonesia — Qualification Analyst",
    subtitle: "Validasi Sterilisasi, Media Fill, HVAC Cleanroom & Room Mapping",
    category: "Pharmaceutical Industry",
    period: "Agu 2014 – Mar 2019",
    type: "career",
    overview:
      "Membangun fondasi teknis mendalam di lingkungan manufaktur farmasi steril melalui keterlibatan langsung dalam validasi sterilisasi, simulasi proses aseptis (Media Fill), kualifikasi cleanroom, dan utilitas kritis.",
    details: [
      "Terlibat langsung dalam kegiatan validasi proses sterilisasi, termasuk pelaksanaan Media Fill, sesuai protokol dan standar mutu industri farmasi.",
      "Melaksanakan kualifikasi sarana penunjang dan sistem utilitas (HVAC dan Compressed Air) serta pengujian parameter lingkungan cleanroom sesuai persyaratan GMP.",
      "Melaksanakan kegiatan room mapping dan temperature mapping, serta mengevaluasi kesesuaian data hasil pengujian terhadap acceptance criteria.",
      "Menyusun dokumentasi dan laporan hasil pengujian serta kualifikasi secara tertib dan tepat waktu, berkoordinasi dengan departemen terkait.",
    ],
    tags: ["Sterilization Validation", "Media Fill", "HVAC & Cleanroom", "Compressed Air", "Room Mapping"],
  },
  {
    id: "linkedin-education-series",
    index: "05",
    title: "Seri Edukasi LinkedIn (CSV, GAMP 5, HVAC)",
    subtitle: "Artikel & Carousel Berbagi Pengetahuan Praktis Validasi Farmasi",
    category: "Knowledge Sharing",
    period: "2026",
    type: "education",
    overview:
      "Inisiatif berbagi pengetahuan di LinkedIn dalam bentuk artikel ringkas dan carousel visual seputar praktik validasi farmasi modern, kepatuhan integritas data, pengujian cleanroom, serta pemanfaatan data analytics di area QA/Validation.",
    details: [
      "Membahas konsep praktis Computer System Validation (CSV), siklus hidup GAMP 5, dan penerapan prinsip ALCOA+ dalam dokumentasi elektronik.",
      "Mengulas parameter kritis kualifikasi HVAC & Cleanroom (HEPA Integrity, Differential Pressure, Airflow, Smoke Study) secara ringkas bagi praktisi pemula maupun lintas fungsi.",
      "Menunjukkan contoh pemanfaatan Excel, SQL, Python, dan Power BI untuk mempercepat analisis tren pemetaan suhu dan pemantauan jadwal kalibrasi.",
    ],
    tags: ["CSV & GAMP 5", "HVAC Cleanroom", "ALCOA+", "LinkedIn Carousel"],
    externalLink: {
      label: "Buka Profil & Aktivitas LinkedIn",
      href: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
    },
    linkedInTopics: [
      {
        title: "Memahami Prinsip GAMP 5 & 21 CFR Part 11 dari Sudut Pandang Praktisi Validasi",
        topic: "CSV & Data Integrity",
        summary: "Panduan ringkas mengenai risk-based approach, kontrol akses, dan peran audit trail pada sistem terkomputerisasi.",
      },
      {
        title: "Checklist Kritis Kualifikasi HVAC & Cleanroom: HEPA, DP, Airflow & Smoke Study",
        topic: "Facility & Cleanroom",
        summary: "Ringkasan parameter pengujian ruang bersih yang wajib terverifikasi pada tahap kualifikasi maupun rekualifikasi.",
      },
      {
        title: "Mengolah Data Temperature Mapping & Jadwal Kalibrasi dengan Python & Power BI",
        topic: "Pharma Data Analytics",
        summary: "Bagaimana analitik data membantu mempercepat evaluasi tren hasil pengukuran dan mencegah keterlambatan jadwal.",
      },
    ],
  },
];
