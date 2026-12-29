export const PROFILE = {
  name: "Siswanto",
  title: "Validation & Qualification Specialist",
  currentRole: "Qualification Staff",
  company: "PT Holi Pharma",
  location: "Cisarua, Kabupaten Bandung Barat",
  phone: "081214625570",
  phoneHref: "tel:+6281214625570",
  whatsappHref:
    "https://wa.me/6281214625570?text=Halo%20Pak%20Siswanto%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.",
  email: "wanyosiswanto@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/wanyosiswanto",
  linkedinActivityUrl:
    "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
  linkedinLabel: "linkedin.com/in/wanyosiswanto",
  cvPath: "/cv-siswanto.pdf",
  portraitPath: "/images/siswanto-hero.png",
  portraitAlt:
    "Siswanto, Validation & Qualification Specialist dengan pengalaman 12+ tahun di industri manufaktur farmasi GMP",
  experienceYears: "12+ tahun",
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "beranda", label: "BERANDA", href: "#beranda" },
  { id: "proyek", label: "PROYEK", href: "#proyek" },
  { id: "tentang", label: "TENTANG", href: "#tentang" },
  { id: "pengalaman", label: "PENGALAMAN", href: "#pengalaman" },
  { id: "kontak", label: "KONTAK", href: "#kontak" },
];

export const PROJECT_CATEGORIES = [
  "Semua",
  "IT & CSV",
  "Sterilisasi & Lab",
  "HVAC & Utilitas",
  "Data & Edukasi",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectVisualType =
  | "valtrack"
  | "sterilization"
  | "hvac"
  | "lifecycle"
  | "linkedin"
  | "sql-analytics";

export interface GuestAccess {
  username: string;
  password: string;
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "Semua">;
  period: string;
  organization: string;
  visualType: ProjectVisualType;
  summary: string;
  highlights: string[];
  standards: string[];
  cardDisclaimer?: string;
  fullDisclaimer?: string;
  externalUrl?: string;
  externalLabel?: string;
  guestAccess?: GuestAccess;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "webapp-monitoring-gmp",
    title: "Web App Monitoring Kualifikasi, Kalibrasi & Validasi",
    subtitle: "Live Demo · 21 CFR Part 11 & GAMP 5",
    category: "IT & CSV",
    period: "2025 – Sekarang",
    organization: "Inisiatif Pribadi · Latar Belakang S1 Teknik Informatika",
    visualType: "valtrack",
    summary:
      "Aplikasi web (CQ Enterprise) yang dirancang secara mandiri untuk memantau jadwal kalibrasi instrumen, kualifikasi peralatan & sarana penunjang, serta validasi secara terpusat. Dilengkapi ringkasan KPI, Master Data, Program Tahunan, dan Realisasi Eksekusi dengan mengacu pada prinsip 21 CFR Part 11 dan GAMP 5.",
    highlights: [
      "Tiga modul terintegrasi (Kalibrasi, Kualifikasi IQ/OQ/PQ, dan Validasi) yang masing-masing dilengkapi Dashboard, Master Data, Program Tahunan, dan Realisasi Eksekusi.",
      "Pemantauan progres bulanan, tingkat kepatuhan (Compliance Rate), serta penandaan otomatis jadwal Due Soon, In Progress, hingga Overdue.",
      "Penerapan prinsip integritas data 21 CFR Part 11 & pendekatan GAMP 5: kontrol akses berbasis peran (termasuk Mode Tamu Read-Only), audit trail, dan struktur basis data SQL.",
    ],
    standards: [
      "21 CFR Part 11",
      "GAMP 5",
      "CSV",
      "SQL",
      "Audit Trail",
      "RBAC",
    ],
    cardDisclaimer:
      "Rancangan & inisiatif pribadi (mengacu prinsip 21 CFR Part 11 & GAMP 5, tanpa klaim lulus audit regulasi).",
    fullDisclaimer:
      "Catatan transparansi: Aplikasi ini merupakan sistem rancangan dan inisiatif pribadi yang dibangun dengan mengacu pada prinsip 21 CFR Part 11 dan GAMP 5, tanpa klaim telah melalui atau lulus audit regulasi resmi.",
    externalUrl: "https://cq-enterprise.vercel.app",
    externalLabel: "Buka Sistem Monitoring",
    guestAccess: {
      username: "tamu2",
      password: "Tamu123!",
      note: "Akun tamu (Mode Read-Only) untuk meninjau tampilan dan modul aplikasi secara langsung.",
    },
  },
  {
    id: "sterilisasi-media-fill",
    title: "Validasi Proses Sterilisasi & Media Fill",
    subtitle: "Sterilisasi · Autoclave, Oven & Pengujian Lab",
    category: "Sterilisasi & Lab",
    period: "2014 – 2025",
    organization: "PT Rohto Laboratories Indonesia & PT Meprofarm",
    visualType: "sterilization",
    summary:
      "Pelaksanaan validasi proses sterilisasi termal pada Autoclave dan Oven serta simulasi proses aseptik (Media Fill) sesuai protokol CPOB/GMP. Mencakup pemetaan distribusi suhu, penetrasi panas, penempatan Biological Indicator (BI), hingga evaluasi hasil pengujian Endotoxin.",
    highlights: [
      "Eksekusi Temperature Distribution dan Heat Penetration Test menggunakan sensor termokopel & data logger terkalibrasi pada siklus sterilisasi.",
      "Keterlibatan aktif dalam pelaksanaan Media Fill (aseptic process simulation) dan pemantauan kesesuaian parameter kritis terhadap kriteria keberterimaan.",
      "Evaluasi hasil Biological Indicator (BI), Endotoxin Test, serta penyusunan laporan validasi secara akurat untuk pemenuhan standar mutu farmasi.",
    ],
    standards: [
      "Sterilization Validation",
      "Media Fill",
      "Heat Penetration",
      "Biological Indicator (BI)",
      "Endotoxin Test",
      "CPOB / GMP",
    ],
  },
  {
    id: "hvac-cleanroom-utilitas",
    title: "Kualifikasi HVAC, Cleanroom & Compressed Air",
    subtitle: "Sarana Penunjang · HEPA, DP, Airflow & Smoke Study",
    category: "HVAC & Utilitas",
    period: "2014 – Sekarang",
    organization: "PT Rohto Laboratories Indonesia, PT Meprofarm & PT Holi Pharma",
    visualType: "hvac",
    summary:
      "Kualifikasi sistem tata udara (HVAC), ruang bersih (Cleanroom), dan Compressed Air System untuk menjaga kaskade tekanan, kebersihan partikel, serta kestabilan suhu ruangan sesuai persyaratan CPOB/GMP.",
    highlights: [
      "Pengujian HEPA Filter Integrity, Differential Pressure (DP), Airflow Velocity & Volume, serta visualisasi pola aliran udara (Smoke Study).",
      "Pelaksanaan Room Mapping dan Temperature Mapping secara berkala menggunakan data logger serta evaluasi kesesuaian titik kritis.",
      "Pengujian parameter lingkungan cleanroom dengan Particle Counter dan Microbial Air Sampler untuk memastikan konsistensi kelas ruangan.",
    ],
    standards: [
      "HVAC",
      "HEPA Integrity",
      "Differential Pressure (DP)",
      "Airflow",
      "Smoke Study",
      "Compressed Air",
    ],
  },
  {
    id: "siklus-iq-oq-pq-fatsat",
    title: "Siklus Kualifikasi IQ/OQ/PQ & FAT/SAT Peralatan",
    subtitle: "Peralatan Produksi & Lab · Koordinasi Lintas Fungsi",
    category: "HVAC & Utilitas",
    period: "2019 – Sekarang",
    organization: "PT Meprofarm & PT Holi Pharma",
    visualType: "lifecycle",
    summary:
      "Pengelolaan siklus hidup kualifikasi menyeluruh mulai dari Factory Acceptance Test (FAT), Site Acceptance Test (SAT), hingga Installation, Operational, dan Performance Qualification (IQ/OQ/PQ) pada mesin produksi farmasi dan instrumen laboratorium.",
    highlights: [
      "Kualifikasi peralatan produksi utama: Capsule Filling, Tablet Press, Blister Packaging, dan Stripping Machine sesuai protokol GMP.",
      "Kualifikasi instrumen laboratorium: Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, dan Microbial Air Sampler.",
      "Pembacaan dasar P&ID dan wiring diagram, investigasi deviasi pasca-perbaikan bersama Engineering & vendor, serta koordinasi QA dan Produksi.",
    ],
    standards: [
      "IQ / OQ / PQ",
      "FAT / SAT",
      "Process Validation",
      "P&ID & Wiring",
      "Deviation & RCA",
      "CPOB / GMP",
    ],
  },
  {
    id: "seri-edukasi-linkedin",
    title: "Seri Edukasi LinkedIn: CSV, GAMP 5 & HVAC",
    subtitle: "Publikasi Teknis · Berbagi Praktik Validasi Farmasi",
    category: "Data & Edukasi",
    period: "Berkelanjutan",
    organization: "Publikasi Mandiri · linkedin.com/in/wanyosiswanto",
    visualType: "linkedin",
    summary:
      "Rangkaian tulisan edukatif di LinkedIn yang merangkum konsep praktis Computer System Validation (CSV), pendekatan berbasis risiko GAMP 5 & 21 CFR Part 11, serta parameter kunci kualifikasi HVAC Cleanroom agar mudah dipahami praktisi farmasi.",
    highlights: [
      "Mengulas fundamental CSV, integritas data ALCOA+, dan penerapan prinsip GAMP 5 dalam pemantauan peralatan serta sistem terkomputerisasi.",
      "Membahas aspek praktis kualifikasi HVAC: HEPA Filter Integrity, kaskade Differential Pressure (DP), Airflow, dan pentingnya Smoke Study.",
      "Berbagi pendekatan pengolahan log kalibrasi dan data kualifikasi menggunakan SQL, Python, dan Microsoft Excel untuk mempercepat evaluasi tren.",
    ],
    standards: ["CSV", "GAMP 5", "HVAC", "21 CFR Part 11", "Edukasi GMP"],
    externalUrl:
      "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
    externalLabel: "Lihat Aktivitas & Tulisan di LinkedIn",
  },
  {
    id: "analisis-kalibrasi-sql-python",
    title: "Analisis Kalibrasi & Rekualifikasi Berbasis SQL & Python",
    subtitle: "Data Analytics · SQL, Python & Microsoft Excel",
    category: "Data & Edukasi",
    period: "2023 – Sekarang",
    organization: "Implementasi Analitik · Lulusan Refocus Academy & UNIKOM",
    visualType: "sql-analytics",
    summary:
      "Pemanfaatan SQL, Python, dan Microsoft Excel untuk pembersihan data (data cleaning), evaluasi sertifikat kalibrasi, pemantauan tenggat rekualifikasi bulanan, serta deteksi anomali tren data logger hasil pengujian.",
    highlights: [
      "Penyusunan kueri SQL untuk mengelompokkan status kalibrasi instrumen, mengidentifikasi aset mendekati tenggat, dan menjaga konsistensi histori.",
      "Skrip Python dan rumus Microsoft Excel untuk mengolah ratusan baris pembacaan sensor/data logger dari pengujian Temperature & Room Mapping.",
      "Mendukung ketepatan jadwal kualifikasi bulanan dan evaluasi hasil kalibrasi dari penyedia jasa eksternal secara terstruktur.",
    ],
    standards: [
      "SQL",
      "Python",
      "Microsoft Excel",
      "Data Cleaning",
      "Kalibrasi",
      "Evaluasi Tren",
    ],
  },
];

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
  icon: "shield" | "building" | "graduation" | "database";
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: "12+ Tahun",
    label: "Pengalaman Manufaktur Farmasi GMP",
    detail: "Konsisten menangani validasi & kualifikasi sejak Agustus 2014",
    icon: "shield",
  },
  {
    value: "3 Perusahaan",
    label: "Rekam Jejak Industri Farmasi",
    detail: "PT Holi Pharma, PT Meprofarm, dan PT Rohto Laboratories Indonesia",
    icon: "building",
  },
  {
    value: "S1 + SMK",
    label: "Teknik Informatika & Analis Kimia",
    detail: "S1 UNIKOM (Nov 2025), SMK Chemica Bandung & Refocus Academy (2023)",
    icon: "graduation",
  },
  {
    value: "SQL · Python",
    label: "Pengolahan Data Validasi & Kalibrasi",
    detail: "Analisis data pengukuran & penjadwalan dengan SQL, Python, dan Excel",
    icon: "database",
  },
];

export interface CareerEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export const CAREER_HISTORY: CareerEntry[] = [
  {
    id: "holi-pharma",
    company: "PT Holi Pharma",
    role: "Qualification Staff",
    period: "Desember 2025 – Sekarang",
    isCurrent: true,
    summary:
      "Mengelola dan mengeksekusi kegiatan kualifikasi peralatan farmasi serta memastikan pemenuhan seluruh protokol dan dokumentasi mutu sesuai standar CPOB/GMP.",
    responsibilities: [
      "Memastikan seluruh persyaratan pelaksanaan kualifikasi dan validasi terpenuhi sesuai prosedur, protokol, serta ketentuan GMP yang berlaku.",
      "Melaksanakan dan mengoordinasikan Installation Qualification (IQ), Operational Qualification (OQ), dan Performance Qualification (PQ) pada peralatan farmasi.",
      "Memastikan kelengkapan dokumentasi mutu, pelaksanaan pengujian teknis, evaluasi hasil pengukuran, serta penyusunan laporan kualifikasi secara akurat.",
      "Memantau progres jadwal kualifikasi dan berkoordinasi aktif bersama departemen Quality Assurance, Produksi, dan Engineering.",
    ],
    tags: ["IQ / OQ / PQ", "CPOB / GMP", "Quality System", "Koordinasi QA"],
  },
  {
    id: "meprofarm",
    company: "PT Meprofarm",
    role: "Qualification Staff",
    period: "Mei 2019 – November 2025",
    summary:
      "Bertanggung jawab penuh atas kualifikasi peralatan produksi, instrumen laboratorium, sarana penunjang, Process Validation, CSV, serta kalibrasi dan investigasi deviasi selama 6,5 tahun.",
    responsibilities: [
      "Melaksanakan kualifikasi IQ/OQ/PQ peralatan produksi (Capsule Filling, Tablet Press, Blister, Stripping), peralatan lab (Climatic Chamber, Incubator, Dissolution Tester, Particle Counter), dan sarana penunjang sesuai GMP.",
      "Mendukung Process Validation dan Computer System Validation (CSV), serta menyusun dan meninjau protokol, laporan pengujian, dan dokumentasi kalibrasi.",
      "Menjalankan pengujian teknis (temperature mapping, heat penetration, pengujian lab pendukung), menganalisis akar masalah deviasi bersama Engineering & vendor, dan memantau verifikasi perbaikan.",
      "Mengelola jadwal kualifikasi bulanan, membantu kalibrasi instrumen & evaluasi sertifikat vendor eksternal, serta memberikan arahan operasional kepada operator di area kerja.",
    ],
    tags: [
      "IQ / OQ / PQ",
      "Process Validation",
      "CSV",
      "FAT / SAT",
      "Kalibrasi",
      "Heat Penetration",
    ],
  },
  {
    id: "rohto",
    company: "PT Rohto Laboratories Indonesia",
    role: "Qualification Analyst",
    period: "Agustus 2014 – Maret 2019",
    summary:
      "Memulai fondasi karier validasi farmasi selama hampir 5 tahun pada validasi proses sterilisasi, Media Fill, kualifikasi HVAC Cleanroom, dan pemetaan lingkungan.",
    responsibilities: [
      "Terlibat dalam validasi proses sterilisasi, termasuk pelaksanaan simulasi aseptik Media Fill sesuai protokol dan standar mutu industri farmasi.",
      "Melaksanakan kualifikasi sarana penunjang dan sistem utilitas (HVAC dan Compressed Air) serta pengujian parameter lingkungan cleanroom untuk pemenuhan GMP.",
      "Menjalankan room mapping dan temperature mapping, mengevaluasi kesesuaian data hasil pengujian, serta menyusun laporan kualifikasi secara tertib dan tepat waktu.",
      "Berkoordinasi dengan departemen terkait dalam mendukung kelancaran kegiatan kualifikasi dan validasi di area steril maupun non-steril.",
    ],
    tags: [
      "Sterilization Validation",
      "Media Fill",
      "HVAC & Cleanroom",
      "Compressed Air",
      "Room Mapping",
    ],
  },
];

export interface ExpertisePillar {
  number: string;
  title: string;
  subtitle: string;
  items: string[];
  tools: string[];
}

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    number: "01",
    title: "Kualifikasi Peralatan & Utilitas",
    subtitle: "Siklus menyeluruh dari FAT/SAT hingga kualifikasi rutin cleanroom",
    items: [
      "Installation Qualification (IQ), Operational Qualification (OQ), Performance Qualification (PQ), serta FAT & SAT.",
      "Kualifikasi HVAC, Cleanroom, dan Compressed Air System: HEPA Filter Integrity, Differential Pressure (DP), Airflow, Smoke Study, Room & Temperature Mapping.",
      "Kualifikasi mesin produksi (Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine) serta verifikasi performa pasca-perbaikan dan pembacaan dasar P&ID & wiring diagram.",
    ],
    tools: [
      "IQ / OQ / PQ",
      "FAT / SAT",
      "HVAC & HEPA",
      "DP & Airflow",
      "Smoke Study",
      "Compressed Air",
    ],
  },
  {
    number: "02",
    title: "Validasi Sterilisasi & Laboratorium",
    subtitle: "Pengujian termal, aseptik, dan kualifikasi instrumen laboratorium",
    items: [
      "Process Validation dan Sterilization Validation (Autoclave & Oven): Temperature Distribution dan Heat Penetration Test.",
      "Pelaksanaan Media Fill (simulasi proses aseptik) serta evaluasi Biological Indicator (BI) dan Endotoxin Test.",
      "Kualifikasi instrumen laboratorium: Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, dan Microbial Air Sampler.",
    ],
    tools: [
      "Process Validation",
      "Media Fill",
      "Autoclave & Oven",
      "Biological Indicator",
      "Endotoxin Test",
      "Lab Instruments",
    ],
  },
  {
    number: "03",
    title: "Sistem Mutu, Kalibrasi & Deviasi",
    subtitle: "Dokumentasi CPOB/GMP, pengendalian pengukuran, dan koordinasi lintas tim",
    items: [
      "Penyusunan dan peninjauan protokol kualifikasi, laporan validasi, serta dokumentasi Quality System sesuai standar CPOB / GMP.",
      "Kalibrasi menggunakan standar, pemasangan sensor & data logger, evaluasi sertifikat kalibrasi vendor eksternal, dan pengolahan data pengukuran.",
      "Investigasi deviasi & tindak lanjut perbaikan (RCA), pengelolaan jadwal kualifikasi bulanan, serta koordinasi QA, Produksi, Engineering, vendor, dan arahan operator.",
    ],
    tools: [
      "CPOB / GMP",
      "Kalibrasi Standar",
      "Data Logger",
      "Deviation & RCA",
      "Schedule Control",
      "Cross-Functional",
    ],
  },
  {
    number: "04",
    title: "Validasi Digital (CSV) & Data Analytics",
    subtitle: "Menjembatani kepatuhan GMP dengan keahlian Teknik Informatika & SQL",
    items: [
      "Computer System Validation (CSV) berbasis pemahaman prinsip 21 CFR Part 11 dan pendekatan berbasis risiko GAMP 5.",
      "Pengolahan data pengukuran, pembersihan data (data cleaning), dan evaluasi tren validasi & kalibrasi menggunakan SQL, Python, dan Microsoft Excel.",
      "Perancangan aplikasi web monitoring jadwal kualifikasi, kalibrasi, dan validasi (inisiatif pribadi) serta berbagi seri edukasi teknis di LinkedIn.",
    ],
    tools: [
      "SQL",
      "Python",
      "Microsoft Excel",
      "CSV",
      "21 CFR Part 11",
      "GAMP 5",
    ],
  },
];

export const EDUCATION_AND_READINESS = {
  education: [
    {
      institution: "Universitas Komputer Indonesia (UNIKOM)",
      program: "Sarjana Teknik Informatika (S1)",
      period: "Lulus November 2025",
      note: "Memperkuat kapabilitas rekayasa sistem, basis data SQL, dan validasi sistem terkomputerisasi (CSV).",
    },
    {
      institution: "Refocus Academy Digital",
      program: "Data Analyst Course",
      period: "Juni 2023 – September 2023",
      note: "Fokus pengolahan dan analisis data menggunakan Microsoft Excel, SQL, dan Python.",
    },
    {
      institution: "SMK Chemica Bandung",
      program: "Analis Kimia",
      period: "Pendidikan Menengah Kejuruan",
      note: "Fondasi analisis laboratorium kimia dan disiplin pengujian mutu industri.",
    },
  ],
  attributes: [
    {
      label: "Domisili",
      value: "Cisarua, Kabupaten Bandung Barat",
    },
    {
      label: "Bahasa",
      value:
        "Bahasa Indonesia (Native) · Bahasa Inggris (Pasif: membaca dokumen teknis, SOP, protokol, dan regulasi)",
    },
    {
      label: "Mobilitas & Kesiapan",
      value:
        "Memiliki SIM A & SIM C aktif · Tidak merokok · Siap tugas lapangan sesuai tanggung jawab pekerjaan",
    },
  ],
} as const;
