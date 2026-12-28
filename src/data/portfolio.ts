export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  code: string;
  value: string;
  label: string;
  detail: string;
}

export interface CompetencyItem {
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon:
    | "ClipboardCheck"
    | "Flame"
    | "Wind"
    | "ShieldCheck"
    | "SlidersHorizontal"
    | "BarChart3";
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  isCurrent?: boolean;
  focus: string;
  responsibilities: string[];
  badges: string[];
}

export interface ValidationTab {
  id: string;
  label: string;
  shortLabel: string;
  code: string;
  summary: string;
  standards: string[];
  parameters: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
}

export interface LinkedInPostSlot {
  id: string;
  format: string;
  topic: string;
  title: string;
  summary: string;
  url: string;
}

export const PROFILE = {
  name: "Siswanto",
  title: "Validation & Qualification Specialist",
  location: "Cisarua, Kabupaten Bandung Barat",
  locationNote: "Dekat area Padalarang",
  phoneDisplay: "0812-1462-5570",
  phoneRaw: "081214625570",
  phoneHref: "tel:+6281214625570",
  whatsappHref: "https://wa.me/6281214625570?text=Halo%20Pak%20Siswanto%2C%20saya%20menghubungi%20melalui%20website%20portofolio%20Anda.",
  email: "wanyosiswanto@gmail.com",
  emailHref: "mailto:wanyosiswanto@gmail.com",
  linkedinDisplay: "linkedin.com/in/wanyosiswanto",
  linkedinHref: "https://www.linkedin.com/in/wanyosiswanto",
  cvHref: "/cv-siswanto.pdf",
  summary:
    "Profesional industri manufaktur farmasi dengan pengalaman lebih dari 12 tahun di bidang validasi, kualifikasi peralatan, dan kalibrasi sesuai GMP (IQ, OQ, PQ, Process Validation, Sterilization Validation/Media Fill, CSV). Lulusan S1 Teknik Informatika UNIKOM (Nov 2025) dengan latar belakang SMK Analis Kimia dan kemampuan data (Excel, SQL, Python, Power BI).",
  heroBadges: [
    "GMP Compliance",
    "IQ / OQ / PQ",
    "CSV",
    "Data Analytics",
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Kompetensi", href: "#kompetensi" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Pengujian", href: "#pengujian" },
  { label: "Inovasi IT", href: "#inovasi-it" },
  { label: "Pendidikan", href: "#pendidikan" },
  { label: "Kontak", href: "#kontak" },
];

export const METRICS: MetricItem[] = [
  {
    code: "EXP-01",
    value: "12+",
    label: "Tahun Pengalaman",
    detail: "Praktik berkelanjutan validasi, kualifikasi, dan kalibrasi industri farmasi GMP sejak 2014.",
  },
  {
    code: "ORG-02",
    value: "3",
    label: "Perusahaan Farmasi",
    detail: "Rekam jejak di PT Holi Pharma, PT Meprofarm, dan PT Rohto Laboratories Indonesia.",
  },
  {
    code: "CRT-03",
    value: "Sterilisasi & HVAC",
    label: "Spesialisasi Kritis",
    detail: "Kualifikasi autoclave, media fill, pemetaan suhu, cleanroom ISO 14644, dan utilitas farmasi.",
  },
  {
    code: "EDU-04",
    value: "S1 Informatika",
    label: "UNIKOM · Nov 2025",
    detail: "Memadukan kompetensi validasi farmasi & analis kimia dengan rekayasa sistem serta analitik data.",
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    index: "01",
    title: "Kualifikasi Peralatan (DQ / IQ / OQ / PQ)",
    category: "Equipment Qualification",
    description:
      "Penyusunan protokol berbasis risiko, eksekusi lapangan, verifikasi instalasi hingga uji kinerja, penanganan deviasi, serta penyusunan laporan akhir kualifikasi yang siap audit CPOB/GMP.",
    tags: ["DQ / IQ / OQ / PQ", "GDP / CPOB", "Risk Assessment"],
    icon: "ClipboardCheck",
  },
  {
    index: "02",
    title: "Validasi Sterilisasi & Proses Aseptis",
    category: "Sterile Assurance",
    description:
      "Kualifikasi autoclave, oven depirogenasi, dan ruang stabilitas mencakup pemetaan distribusi panas, penetrasi panas, evaluasi biological indicator, serta dukungan simulasi proses aseptis (Media Fill).",
    tags: ["Autoclave", "Thermal Mapping", "Media Fill"],
    icon: "Flame",
  },
  {
    index: "03",
    title: "Kualifikasi HVAC, Cleanroom & Utilitas",
    category: "Facility & Environment",
    description:
      "Pengujian ruang bersih dan sistem tata udara sesuai ISO 14644 & CPOB: particle count, HEPA integrity (PAO/DOP), airflow velocity, air change rate, recovery time, serta verifikasi sistem air dan udara tekan.",
    tags: ["ISO 14644", "HEPA Integrity", "Cleanroom Class A–D"],
    icon: "Wind",
  },
  {
    index: "04",
    title: "Computerized System Validation (CSV)",
    category: "Data Integrity",
    description:
      "Evaluasi sistem terkomputerisasi di area produksi dan laboratorium mengacu prinsip GAMP 5, 21 CFR Part 11, dan ALCOA+ mencakup audit trail, kontrol akses pengguna, serta keutuhan jejak data elektronik.",
    tags: ["GAMP 5", "21 CFR Part 11", "ALCOA+"],
    icon: "ShieldCheck",
  },
  {
    index: "05",
    title: "Process Validation & Kalibrasi Instrumen",
    category: "Process & Metrology",
    description:
      "Dukungan validasi proses manufaktur (PPQ), verifikasi pembersihan, serta pengelolaan jadwal, pelaksanaan, dan evaluasi sertifikat kalibrasi instrumen kritis (suhu, tekanan, massa, aliran).",
    tags: ["Process Validation", "Kalibrasi", "Ketertelusuran"],
    icon: "SlidersHorizontal",
  },
  {
    index: "06",
    title: "Analitik Data & Digitalisasi Validasi",
    category: "Pharma Data & IT",
    description:
      "Pengolahan data mentah kualifikasi dan tren lingkungan menggunakan Excel lanjutan, SQL, Python, dan Power BI untuk mempercepat analisis deviasi serta memantau kepatuhan jadwal rekualifikasi.",
    tags: ["SQL & Python", "Power BI", "Excel Automation"],
    icon: "BarChart3",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "holi-pharma",
    company: "PT Holi Pharma",
    role: "Qualification Staff",
    period: "Des 2025 – Sekarang",
    duration: "Aktif",
    isCurrent: true,
    focus: "Kualifikasi fasilitas, peralatan produksi & laboratorium, serta penataan sistem kepatuhan GMP.",
    responsibilities: [
      "Menyusun protokol dan melaksanakan kualifikasi (DQ, IQ, OQ, PQ) untuk peralatan produksi, instrumen laboratorium, serta sistem penunjang kritis sesuai standar CPOB/GMP.",
      "Mengelola pemantauan jadwal rekualifikasi periodik dan verifikasi status kalibrasi guna menjaga kesinambungan status tervalidasi seluruh aset kritis.",
      "Melakukan investigasi awal deviasi kualifikasi, berkoordinasi lintas departemen (QA, Teknik, Produksi, QC), dan memantau penyelesaian tindakan perbaikan (CAPA).",
      "Menerapkan kerapian dokumentasi teknis dan pelacakan data kualifikasi secara terstruktur untuk mendukung kesiapan inspeksi regulasi.",
    ],
    badges: [
      "IQ / OQ / PQ",
      "CPOB / GMP",
      "HVAC & Utility",
      "Kalibrasi",
      "Deviation & CAPA",
    ],
  },
  {
    id: "meprofarm",
    company: "PT Meprofarm",
    role: "Qualification Staff",
    period: "Mei 2019 – Nov 2025",
    duration: "6 Tahun 7 Bulan",
    focus: "Validasi sterilisasi, media fill, kualifikasi HVAC/cleanroom, FAT/SAT, serta evaluasi CSV.",
    responsibilities: [
      "Melaksanakan kualifikasi dan rekualifikasi peralatan manufaktur steril dan non-steril, termasuk validasi sterilisasi panas (autoclave, oven depirogenasi) serta pemetaan suhu (thermal mapping).",
      "Berperan dalam eksekusi dan dokumentasi dukungan Aseptic Process Simulation (Media Fill) serta verifikasi parameter kritis area aseptis.",
      "Melaksanakan pengujian kualifikasi sistem HVAC & Cleanroom meliputi particle count, HEPA filter integrity test, airflow velocity, ACH, pressure differential, dan recovery test.",
      "Menjalankan kegiatan Factory Acceptance Testing (FAT) dan Site Acceptance Testing (SAT) untuk pengadaan mesin baru serta mendukung evaluasi Computerized System Validation (CSV).",
    ],
    badges: [
      "Sterilization Validation",
      "Media Fill",
      "HVAC & Cleanroom",
      "FAT / SAT",
      "Thermal Mapping",
      "CSV",
    ],
  },
  {
    id: "rohto",
    company: "PT Rohto Laboratories Indonesia",
    role: "Qualification Analyst",
    period: "Agu 2014 – Mar 2019",
    duration: "4 Tahun 8 Bulan",
    focus: "Fondasi kuat kualifikasi peralatan sediaan steril/oftalmik, instrumen QC, dan kalibrasi presisi.",
    responsibilities: [
      "Menjalankan protokol kualifikasi instalasi, operasional, dan kinerja (IQ/OQ/PQ) untuk peralatan laboratorium QC kimia-mikrobiologi dan mesin produksi sediaan farmasi steril.",
      "Melakukan pengujian berkala sistem tata udara ruang bersih (HVAC), sistem air murni (water system), dan lingkungan terkontrol sesuai pedoman GMP.",
      "Mendukung program kalibrasi internal maupun eksternal untuk sensor suhu, tekanan, timbangan analitik, dan instrumen pengukur parameter proses kritis.",
      "Memverifikasi kelengkapan data mentah (raw data) dan menyusun laporan akhir kualifikasi berdasarkan prinsip Good Documentation Practice (GDP).",
    ],
    badges: [
      "IQ / OQ / PQ",
      "Sediaan Steril",
      "QC Lab Instruments",
      "Water System",
      "Kalibrasi",
      "GDP",
    ],
  },
];

export const VALIDATION_TABS: ValidationTab[] = [
  {
    id: "sterilisasi",
    label: "Sterilisasi & Lab",
    shortLabel: "Sterilisasi & Lab",
    code: "SCOPE-01 // THERMAL & QC",
    summary:
      "Verifikasi keandalan proses sterilisasi termal, kondisi aseptis, serta kinerja instrumen laboratorium analitik dan mikrobiologi untuk memastikan keamanan produk steril maupun non-steril.",
    standards: ["CPOB Aneks 1", "PDA Technical Report", "USP <1229>", "ISO 17665"],
    parameters: [
      {
        title: "Thermal Distribution & Heat Penetration",
        detail:
          "Pemetaan titik dingin (cold spot) dan perhitungan nilai F0 pada autoclave, oven depirogenasi, stability chamber, serta inkubator.",
      },
      {
        title: "Biological & Chemical Indicator Verification",
        detail:
          "Integrasi uji indikator biologis dan kimiawi dalam kualifikasi kinerja (PQ) untuk pembuktian tingkat jaminan sterilitas (SAL).",
      },
      {
        title: "Aseptic Process Simulation (Media Fill)",
        detail:
          "Dukungan persiapan protokol, verifikasi kesiapan peralatan & ruang aseptis, serta dokumentasi evaluasi simulasi pengisian media.",
      },
      {
        title: "Kualifikasi Instrumen Laboratorium QC",
        detail:
          "IQ/OQ/PQ peralatan analitik dan mikrobiologi seperti HPLC, spektrofotometer, timbangan analitik, pH meter, LAF, dan Biosafety Cabinet.",
      },
    ],
    deliverables: [
      "Protokol & Laporan Thermal Mapping (Empty & Loaded Chamber)",
      "Profil Penetrasi Panas & Evaluasi Kriteria Penerimaan F0",
      "Dokumentasi Kualifikasi Instrumen Lab & Verifikasi Raw Data",
    ],
  },
  {
    id: "hvac",
    label: "HVAC & Cleanroom",
    shortLabel: "HVAC & Cleanroom",
    code: "SCOPE-02 // CONTROLLED AREA",
    summary:
      "Pengujian menyeluruh terhadap sistem tata udara dan ruang bersih (Kelas A, B, C, D) dalam kondisi At Rest maupun In Operation untuk menjaga pengendalian kontaminasi partikulat dan mikroba.",
    standards: ["ISO 14644-1 / -3", "CPOB / PIC/S GMP", "WHO TRS HVAC"],
    parameters: [
      {
        title: "Airborne Particle Count",
        detail:
          "Pengukuran jumlah partikel non-viabel (0,5 μm & 5,0 μm) untuk klasifikasi dan rekualifikasi ruang bersih sesuai batas ISO/CPOB.",
      },
      {
        title: "HEPA Filter Integrity Test (PAO / DOP)",
        detail:
          "Uji kebocoran filter terminal menggunakan aerosol photometer untuk memastikan efisiensi filtrasi tanpa bypass pada media maupun gasket.",
      },
      {
        title: "Airflow Velocity, ACH & Smoke Study",
        detail:
          "Pengukuran kecepatan aliran udara laminar (LAF), perhitungan pertukaran udara per jam (ACH), serta visualisasi pola aliran udara.",
      },
      {
        title: "Pressure Cascade, Recovery & T/RH Mapping",
        detail:
          "Verifikasi perbedaan tekanan antar-ruang, waktu pemulihan kebersihan (recovery time), serta pemetaan suhu dan kelembapan relatif.",
      },
    ],
    deliverables: [
      "Laporan Klasifikasi Cleanroom (At Rest & In Operation)",
      "Sertifikat & Peta Uji Kebocoran Filter HEPA",
      "Analisis Tren Suhu, Kelembapan, dan Differential Pressure",
    ],
  },
  {
    id: "peralatan",
    label: "Peralatan Produksi & Lab",
    shortLabel: "Peralatan & Utilitas",
    code: "SCOPE-03 // PROCESS & UTILITY",
    summary:
      "Pendekatan siklus hidup penuh dari kualifikasi mesin produksi, sistem utilitas kritis, hingga validasi proses dan kalibrasi untuk menjamin konsistensi mutu setiap bets produksi.",
    standards: ["CPOB Bab 12", "ASTM E2500", "GAMP 5", "ISO/IEC 17025 (Ref.)"],
    parameters: [
      {
        title: "Kualifikasi Mesin Produksi Farmasi",
        detail:
          "IQ/OQ/PQ mesin sediaan steril, cair, semi-padat, dan padat (filling, capping, mixing tank, granulator, tablet press, blister, packaging).",
      },
      {
        title: "Sistem Utilitas Kritis Farmasi",
        detail:
          "Kualifikasi Purified Water (PW) / WFI generation & distribution loop, Compressed Air, dan Pure Steam sesuai batas kimia-mikrobiologi.",
      },
      {
        title: "Process Validation & Cleaning Support",
        detail:
          "Eksekusi Process Performance Qualification (PPQ), evaluasi parameter proses kritis (CPP), serta dukungan verifikasi pembersihan.",
      },
      {
        title: "Kalibrasi & Verifikasi Instrumen Kritis",
        detail:
          "Penjadwalan, eksekusi, dan evaluasi ketidakpastian serta batas keberterimaan sertifikat kalibrasi sensor proses dan alat ukur QC.",
      },
    ],
    deliverables: [
      "Validation Master Plan (VMP) Matrix & Traceability Matrix",
      "Protokol & Laporan IQ/OQ/PQ serta Process Validation",
      "Ringkasan Status Kalibrasi & Evaluasi Out-of-Tolerance (OOT)",
    ],
  },
  {
    id: "fatsat",
    label: "FAT / SAT",
    shortLabel: "FAT / SAT",
    code: "SCOPE-04 // COMMISSIONING",
    summary:
      "Pengujian penerimaan mesin baru secara sistematis di pabrik pembuat (FAT) maupun setelah terpasang di fasilitas produksi (SAT) untuk mendeteksi ketidaksesuaian sejak dini sebelum kualifikasi resmi.",
    standards: ["URS / FS / DS", "ASTM E2500", "ISPE Commissioning & Qualification"],
    parameters: [
      {
        title: "Design Review & URS Traceability",
        detail:
          "Menelaah kesesuaian spesifikasi desain (DQ/FS/DS) terhadap User Requirement Specification (URS) serta persyaratan keselamatan dan GMP.",
      },
      {
        title: "Factory Acceptance Testing (FAT)",
        detail:
          "Verifikasi konstruksi material (SS 316L, sertifikat las), uji fungsi mekanikal, alarm, interlock, HMI, dan dokumentasi vendor sebelum pengiriman.",
      },
      {
        title: "Site Acceptance Testing (SAT)",
        detail:
          "Pemeriksaan kelengkapan pengiriman, koneksi utilitas di lokasi pabrik, uji operasional awal, serta penutupan punch list hasil FAT.",
      },
      {
        title: "Leveraging FAT/SAT ke Siklus IQ/OQ",
        detail:
          "Menyusun dokumentasi uji yang terstruktur agar pengujian yang tidak terpengaruh transportasi dapat dimanfaatkan secara efisien pada tahap IQ/OQ.",
      },
    ],
    deliverables: [
      "Checklist Verifikasi URS & Punch List Tracking",
      "Laporan Eksekusi FAT/SAT & Serah Terima Dokumentasi Vendor",
      "Rekomendasi Kesiapan Transisi Menuju Tahap IQ/OQ/PQ",
    ],
  },
];

export const LINKEDIN_POST_SLOTS: LinkedInPostSlot[] = [
  {
    id: "slot-1",
    format: "Carousel / Artikel",
    topic: "GMP & Validasi",
    title: "Pendekatan Terstruktur IQ, OQ, PQ dan Manajemen Deviasi di Industri Farmasi",
    summary:
      "Catatan praktis menyusun protokol kualifikasi berbasis risiko, menetapkan acceptance criteria yang terukur, serta menutup deviasi secara efektif.",
    url: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
  },
  {
    id: "slot-2",
    format: "Edukasi CSV",
    topic: "21 CFR Part 11 & GAMP 5",
    title: "Prinsip Integritas Data (ALCOA+) dan Audit Trail pada Sistem Terkomputerisasi",
    summary:
      "Membahas sudut pandang praktisi validasi dan latar belakang informatika dalam merancang alur pencatatan elektronik yang akuntabel.",
    url: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
  },
  {
    id: "slot-3",
    format: "Data & Validasi",
    topic: "Pharma Data Analytics",
    title: "Memanfaatkan SQL, Python, dan Power BI untuk Pemantauan Jadwal Kalibrasi & Tren Mapping",
    summary:
      "Studi kasus sederhana mengolah data operasional kualifikasi agar pemantauan tren suhu, RH, dan tenggat rekualifikasi lebih cepat terbaca.",
    url: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
  },
];

export const EDUCATION_LIST = [
  {
    period: "Lulus Nov 2025",
    degree: "S1 Teknik Informatika",
    institution: "Universitas Komputer Indonesia (UNIKOM)",
    location: "Bandung",
    detail:
      "Memperkuat kompetensi rekayasa perangkat lunak, basis data, dan sistem informasi untuk mendukung digitalisasi validasi farmasi serta Computerized System Validation (CSV).",
  },
  {
    period: "2023",
    degree: "Pelatihan Data Analytics",
    institution: "Refocus Academy",
    location: "Program Intensif",
    detail:
      "Penguasaan pengolahan, pemodelan, dan visualisasi data bisnis maupun operasional menggunakan SQL, Python, Power BI, dan Microsoft Excel.",
  },
  {
    period: "Pendidikan Kejuruan",
    degree: "Analis Kimia",
    institution: "SMK Chemica Bandung",
    location: "Bandung",
    detail:
      "Fondasi kuat kimia analitik, operasional instrumen laboratorium, pengujian mutu, serta disiplin Good Laboratory Practice (GLP).",
  },
];

export const ADDITIONAL_INFO = [
  {
    label: "Bahasa",
    value: "Indonesia (Native) · Inggris (Pasif)",
    note: "Terbiasa membaca dan memahami SOP, protokol validasi, manual teknis peralatan, serta pedoman GMP/ISO/GAMP berbahasa Inggris.",
  },
  {
    label: "Domisili",
    value: "Cisarua, Kab. Bandung Barat",
    note: "Berlokasi dekat area Padalarang dengan akses strategis menuju kawasan industri Bandung Barat, Cimahi, dan Bandung Raya.",
  },
  {
    label: "Lisensi Mengemudi",
    value: "SIM A & SIM C Aktif",
    note: "Siap mendukung mobilitas kerja lapangan, kunjungan vendor (FAT), maupun operasional lintas fasilitas.",
  },
  {
    label: "Preferensi Lingkungan Kerja",
    value: "Tidak Merokok",
    note: "Mendukung standar kebersihan personal, kesehatan kerja, serta kepatuhan ketat di area produksi steril & cleanroom.",
  },
];
