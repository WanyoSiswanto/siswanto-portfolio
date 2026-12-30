import type { Language } from "@/context/LanguageContext";
import type {
  CareerEntry,
  ExpertisePillar,
  HeroMetric,
  NavItem,
  ProjectItem,
  ProjectVisualType,
} from "@/data/portfolio";

export type ProjectCategoryKey =
  | "all"
  | "it-csv"
  | "sterilization"
  | "hvac"
  | "data-edu";

export interface BilingualProfile {
  name: string;
  title: string;
  currentRole: string;
  company: string;
  location: string;
  email: string;
  linkedinUrl: string;
  linkedinActivityUrl: string;
  linkedinLabel: string;
  cvPath: string;
  cvDownloadName: string;
  portraitPath: string;
  portraitAlt: string;
  experienceYears: string;
}

export interface ProjectVisualMeta {
  src: string;
  alt: string;
  badge: string;
  objectPosition: "object-top" | "object-center";
  isLiveApp?: boolean;
}

export interface LocalizedProject extends Omit<ProjectItem, "category"> {
  categoryKey: Exclude<ProjectCategoryKey, "all">;
  categoryLabel: string;
  caseStudyHref?: string;
  /** Set false for upcoming draft case studies so they stay hidden until authored. */
  published?: boolean;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  note?: string;
}

export interface ProfileAttribute {
  label: string;
  value: string;
}

export interface FeaturedInsightItem {
  id: string;
  series: string;
  title: string;
  summary: string;
  tags: string[];
  url: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  focus: string;
}

export interface PortfolioCopy {
  profile: BilingualProfile;
  navItems: NavItem[];
  nav: {
    homeAria: string;
    mainNavAria: string;
    contactCta: string;
    downloadCv: string;
    openMenuAria: string;
    closeMenuAria: string;
    langSwitchAria: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    bioPart1: string;
    bioHighlight: string;
    bioPart2: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    statusOpen: string;
    statusRole: string;
    statusCta: string;
  };
  works: {
    eyebrow: string;
    heading: string;
    downloadFullCv: string;
    filterAria: string;
    categories: { key: ProjectCategoryKey; label: string }[];
    readCaseStudyCta: string;
    liveDemoBadge: string;
    honestNotePrefix: string;
    closeModalAria: string;
    guestAccessTitle: string;
    usernameLabel: string;
    passwordLabel: string;
    copyUsernameAria: string;
    copyPasswordAria: string;
    copy: string;
    copied: string;
    scopeHeading: string;
    standardsHeading: string;
    defaultExternalLabel: string;
    discussionNote: string;
    closeButton: string;
  };
  projects: LocalizedProject[];
  projectVisuals: Record<ProjectVisualType, ProjectVisualMeta>;
  about: {
    eyebrow: string;
    heading: string;
    paragraph1: {
      beforeSmk: string;
      smk: string;
      afterSmk: string;
      rohto: string;
      meprofarm: string;
      beforeHoli: string;
      holi: string;
      afterHoli: string;
    };
    paragraph2: {
      beforeUnikom: string;
      unikom: string;
      afterUnikom: string;
      focus: string;
      afterFocus: string;
    };
    readinessTitle: string;
    educationTitle: string;
    metrics: HeroMetric[];
    education: EducationItem[];
    attributes: ProfileAttribute[];
  };
  career: {
    eyebrow: string;
    heading: string;
    intro: string;
    currentBadge: string;
    history: CareerEntry[];
  };
  expertise: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillarTag: string;
    pillars: ExpertisePillar[];
    certificationsEyebrow: string;
    certificationsTitle: string;
    certificationsNote: string;
    certifications: CertificationItem[];
  };
  insights: {
    eyebrow: string;
    heading: string;
    intro: string;
    readOnLinkedinCta: string;
    items: FeaturedInsightItem[];
  };
  footer: {
    eyebrow: string;
    heading: string;
    description: string;
    emailCta: string;
    linkedinCta: string;
    downloadCv: string;
    emailLabel: string;
    copy: string;
    copied: string;
    linkedinLabel: string;
    locationLabel: string;
    backToTop: string;
  };
}

const SHARED_VISUAL_PATHS: Record<
  ProjectVisualType,
  { src: string; objectPosition: "object-top" | "object-center"; isLiveApp?: boolean }
> = {
  valtrack: {
    src: "/images/thumb-cq-enterprise.png",
    objectPosition: "object-top",
    isLiveApp: true,
  },
  sterilization: {
    src: "/images/thumb-sterilization.png",
    objectPosition: "object-center",
  },
  hvac: {
    src: "/images/thumb-hvac.png",
    objectPosition: "object-center",
  },
  lifecycle: {
    src: "/images/thumb-lifecycle.png",
    objectPosition: "object-center",
  },
  linkedin: {
    src: "/images/thumb-csv.png",
    objectPosition: "object-center",
  },
  "sql-analytics": {
    src: "/images/thumb-sql-analytics.png",
    objectPosition: "object-center",
  },
  "iot-logger": {
    src: "/images/thumb-iot-logger.png",
    objectPosition: "object-center",
  },
};

export const PORTFOLIO_COPY: Record<Language, PortfolioCopy> = {
  id: {
    profile: {
      name: "Siswanto",
      title: "Validation & Qualification Specialist",
      currentRole: "Qualification Staff",
      company: "PT Holi Pharma",
      location: "Bandung Area, Indonesia",
      email: "wanyosiswanto@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/wanyosiswanto",
      linkedinActivityUrl:
        "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
      linkedinLabel: "linkedin.com/in/wanyosiswanto",
      cvPath: "/cv-siswanto.pdf",
      cvDownloadName: "CV-Siswanto-Validation-ID.pdf",
      portraitPath: "/images/siswanto-hero.png",
      portraitAlt:
        "Siswanto, Validation & Qualification Specialist dengan pengalaman 12+ tahun di industri manufaktur farmasi GMP",
      experienceYears: "12+ tahun",
    },
    navItems: [
      { id: "beranda", label: "BERANDA", href: "#beranda" },
      { id: "proyek", label: "PROYEK", href: "#proyek" },
      { id: "tentang", label: "TENTANG", href: "#tentang" },
      { id: "pengalaman", label: "PENGALAMAN", href: "#pengalaman" },
      { id: "keahlian", label: "KEAHLIAN", href: "#keahlian" },
      { id: "kontak", label: "KONTAK", href: "#kontak" },
    ],
    nav: {
      homeAria: "Beranda Siswanto",
      mainNavAria: "Navigasi utama",
      contactCta: "Hubungi Saya",
      downloadCv: "Unduh CV PDF (ID)",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      langSwitchAria: "Pilih bahasa situs",
    },
    hero: {
      eyebrow: "HALO, SAYA SISWANTO",
      headlinePrefix:
        "Menjaga mutu dan kepatuhan industri farmasi melalui validasi yang ",
      headlineAccent: "terukur",
      headlineSuffix: ".",
      bioPart1: "Praktisi kualifikasi dan validasi dengan pengalaman ",
      bioHighlight: "12+ tahun di lingkungan CPOB/GMP",
      bioPart2:
        ", mencakup siklus sistem, peralatan, serta integrasi data yang andal.",
      primaryCta: "Lihat Portofolio",
      secondaryCta: "Unduh CV (ID)",
      scrollCue: "Scroll Down",
      statusOpen: "Terbuka Untuk Peluang",
      statusRole: "Validation & Qualification Specialist · 12+ Tahun GMP",
      statusCta: "Hubungi Saya",
    },
    works: {
      eyebrow: "PORTOFOLIO & STUDI KASUS",
      heading: "Proyek & Inisiatif Terpilih",
      downloadFullCv: "Unduh CV Lengkap (ID)",
      filterAria: "Filter kategori proyek",
      categories: [
        { key: "all", label: "Semua" },
        { key: "it-csv", label: "IT & CSV" },
        { key: "sterilization", label: "Sterilisasi & Lab" },
        { key: "hvac", label: "HVAC & Utilitas" },
        { key: "data-edu", label: "Data & Edukasi" },
      ],
      readCaseStudyCta: "Baca Studi Kasus Lengkap",
      liveDemoBadge: "Tersedia Live Demo & Akun Tamu",
      honestNotePrefix: "Catatan jujur: ",
      closeModalAria: "Tutup detail proyek",
      guestAccessTitle: "Akses Live Demo (Akun Tamu)",
      usernameLabel: "Username",
      passwordLabel: "Password",
      copyUsernameAria: "Salin username akun tamu",
      copyPasswordAria: "Salin password akun tamu",
      copy: "Salin",
      copied: "Tersalin",
      scopeHeading: "Ruang Lingkup & Kontribusi",
      standardsHeading: "Standar & Perangkat",
      defaultExternalLabel: "Buka Tautan",
      discussionNote: "Dokumentasi & rincian teknis tersedia saat diskusi.",
      closeButton: "Tutup",
    },
    projects: [
      {
        id: "validasi-sterilisasi-depirogenasi",
        title: "Validasi Proses Sterilisasi Termal & Depirogenasi",
        subtitle:
          "Autoclave (Moist Heat) · Dry Heat Oven · Depyrogenation Tunnel (Inline)",
        categoryKey: "sterilization",
        categoryLabel: "Sterilizer",
        period: "Studi Kasus 01",
        organization: "Sterile Manufacturing & QC · CPOB / GMP",
        visualType: "sterilization",
        caseStudyHref: "/proyek/validasi-sterilisasi-depirogenasi",
        summary:
          "Mencakup perancangan protokol Kualifikasi Kinerja (PQ), pemetaan termal ruang kosong dan bermuatan, uji penetrasi panas, serta verifikasi Biological Indicator (BI) dan endotoksin pada Autoclave, Dry Heat Oven, dan Depyrogenation Tunnel.",
        highlights: [
          "Pemetaan kebutuhan pengguna (User Load Mapping) dan pemisahan siklus worst-case load.",
          "Pemetaan distribusi suhu ruang kosong (staggered TC) hingga bermuatan dan uji penetrasi panas.",
          "Verifikasi efektivitas sterilisasi & depirogenasi menggunakan Biological Indicator (BI) dan Endotoxin Indicator.",
        ],
        standards: [
          "CPOB / GMP",
          "Thermal Mapping",
          "Heat Penetration",
          "Biological Indicator (BI)",
          "Endotoxin Challenge",
          "Autoclave · Oven · Tunnel",
        ],
      },
      {
        id: "kualifikasi-hvac-cleanroom",
        title: "Kualifikasi Sistem Tata Udara (HVAC) & Cleanroom",
        subtitle:
          "Kelas Steril (A-D) & Non-Steril (E-F) · CPOB 2024 & ISO 14644",
        categoryKey: "hvac",
        categoryLabel: "Utilitas",
        period: "Studi Kasus 02",
        organization: "HVAC & Cleanroom Qualification · CPOB 2024",
        visualType: "hvac",
        caseStudyHref: "/proyek/kualifikasi-hvac-cleanroom",
        summary:
          "Pengujian kualifikasi kinerja ruang bersih lintas kelas kebersihan (Steril & Non-Steril) berdasarkan standar CPOB 2024, ISO 14644-1:2015, dan ISO 14644-3:2019 mencakup partikel, mikroba, DP, HEPA integrity, smoke study, ACH, dan recovery time.",
        highlights: [
          "Pemetaan suhu & RH, jumlah partikel non-viabel (ISO 14644-1:2015), dan pemantauan mikroba viabel.",
          "Verifikasi perbedaan tekanan (Cascade, Bubble, Sink), visualisasi asap (Smoke Study), serta uji integritas HEPA (ISO 14644-3:2019).",
          "Perhitungan Air Change per Hour (ACH) terstandarisasi dan verifikasi Recovery Time < 15-20 menit.",
        ],
        standards: [
          "CPOB 2024",
          "ISO 14644-1:2015",
          "ISO 14644-3:2019",
          "HEPA Integrity",
          "Differential Pressure",
          "Smoke Study & ACH",
        ],
      },
      {
        id: "siklus-kualifikasi-peralatan",
        title: "Siklus Kualifikasi Peralatan: Dari URS, FAT/SAT hingga IQ/OQ/PQ",
        subtitle:
          "Peralatan Produksi & Lab · Risk-Based Qualification & Kajian CSV",
        categoryKey: "hvac",
        categoryLabel: "Equipment",
        period: "Studi Kasus 03",
        organization: "Equipment Qualification & Lifecycle Management",
        visualType: "lifecycle",
        caseStudyHref: "/proyek/siklus-kualifikasi-peralatan",
        summary:
          "Pengelolaan siklus hidup kualifikasi peralatan produksi dan laboratorium sejak analisis kebutuhan (URS), FAT/SAT hingga IQ/OQ/PQ, termasuk pembelajaran lapangan dari mesin Tube Filling dan kajian awal CSV.",
        highlights: [
          "Penyelarasan URS dan FAT sejak awal untuk menangkap celah mekanis, keselamatan, dan kontrol digital.",
          "Studi kasus nyata mesin Tube Filling: modifikasi pintu pengaman, re-coding firmware kontrol, dan justifikasi parameter kecepatan di tahap OQ.",
          "Verifikasi P&ID/wiring diagram, koordinasi deviasi lintas fungsi, serta skrining awal kebutuhan CSV.",
        ],
        standards: [
          "URS & FAT/SAT",
          "IQ / OQ / PQ",
          "P&ID & Wiring",
          "Hardware & Firmware",
          "CSV Assessment",
          "Deviation & RCA",
        ],
      },
      {
        id: "computerized-system-validation",
        title: "Computerized System Validation (CSV)",
        subtitle:
          "Intended Use · Risk-Based Validation · Mencegah Over-Validation",
        categoryKey: "it-csv",
        categoryLabel: "CSV",
        period: "Studi Kasus 04",
        organization: "Data Integrity & Software Compliance",
        visualType: "linkedin",
        caseStudyHref: "/proyek/computerized-system-validation",
        summary:
          "Pendekatan berbasis risiko dan berpikir kritis dalam menentukan ruang lingkup validasi sistem terkomputerisasi, menggabungkan pengalaman praktis lapangan (SCADA/BAS, Brevetti, HPLC) serta diskusi bersama praktisi CSV.",
        highlights: [
          "Verifikasi lapangan pada SCADA/BAS (alarm HVAC), Brevetti visual inspection (firmware & access level), serta HPLC (business process & audit trail).",
          "Penerapan saling melengkapi antara ISPE GAMP 5 (2nd Edition), USP <1058>, USP <1029>, dan ALCOA+ / 21 CFR Part 11.",
          "Kajian kritis untuk mencegah over-validation: timbangan standalone vs. LIMS serta evaluasi proporsional pada Kategori 5.",
        ],
        standards: [
          "ISPE GAMP 5 (2nd Ed.)",
          "USP <1058> & <1029>",
          "ALCOA+ / 21 CFR Part 11",
          "Risk-Based CSV",
          "SCADA · Brevetti · HPLC",
        ],
      },
      // --- DRAFT STUDI KASUS LANJUTAN (published: false hingga naskah siap) ---
      {
        id: "aseptic-process-simulation-media-fill",
        title: "Aseptic Process Simulation (Media Fill)",
        subtitle: "Simulasi Proses Aseptik · Terpisah dari Sterilisasi Peralatan",
        categoryKey: "sterilization",
        categoryLabel: "Sterilisasi & Lab",
        period: "Draft Studi Kasus",
        organization: "Sterile Manufacturing · CPOB / GMP",
        visualType: "sterilization",
        published: false,
        summary:
          "Draft slot untuk studi kasus simulasi proses aseptik (Media Fill) mencakup desain intervensi, inkubasi, inspeksi visual, dan evaluasi kriteria keberterimaan.",
        highlights: [],
        standards: ["Media Fill", "Aseptic Process", "CPOB / GMP"],
      },
      {
        id: "utility-qualification",
        title: "Kualifikasi Sistem Utilitas (PW, WFI, Pure Steam & Compressed Air)",
        subtitle: "Sarana Penunjang Kritis · Purified Water, WFI, Pure Steam & CA",
        categoryKey: "hvac",
        categoryLabel: "Utilitas",
        period: "Draft Studi Kasus",
        organization: "Utility Qualification · CPOB / GMP",
        visualType: "hvac",
        published: false,
        summary:
          "Draft slot untuk studi kasus kualifikasi sistem utilitas farmasi mencakup Purified Water, WFI, Pure Steam, dan Compressed Air.",
        highlights: [],
        standards: ["Purified Water", "WFI", "Pure Steam", "Compressed Air"],
      },
      {
        id: "cq-enterprise",
        title: "CQ Enterprise: Sistem Monitoring Kalibrasi, Kualifikasi & Validasi",
        subtitle:
          "Live Web App · 21 CFR Part 11, GAMP 5 & Auto-Generated RIV",
        categoryKey: "it-csv",
        categoryLabel: "Digitalisasi & Otomasi",
        period: "Studi Kasus 05",
        organization: "Karya & Pengembangan Sistem · Full-Stack",
        visualType: "valtrack",
        caseStudyHref: "/proyek/cq-enterprise",
        published: true,
        summary:
          "Aplikasi web untuk mengelola jadwal kalibrasi, kualifikasi, validasi, approval berjenjang, audit trail, tanda tangan elektronik, serta penyusunan Rencana Induk Validasi (RIV) otomatis.",
        highlights: [
          "Manajemen level akses (RBAC), audit trail, tanda tangan elektronik, dan alur approval berjenjang.",
          "Penyusunan draf Rencana Induk Validasi (RIV) otomatis dan Dashboard KPI real-time.",
        ],
        standards: [
          "21 CFR Part 11",
          "GAMP 5",
          "ALCOA+",
          "RBAC & Audit Trail",
          "Auto RIV",
        ],
        cardDisclaimer:
          "Menerapkan prinsip 21 CFR Part 11 & GAMP 5 dalam desain sistem, sudah dapat digunakan reguler tanpa mengklaim lolos audit resmi atau sertifikasi penuh.",
        externalUrl: "https://cq-enterprise.vercel.app/",
        externalLabel: "Lihat Aplikasi Live",
        guestAccess: {
          username: "tamu2",
          password: "Tamu123!",
          note: "Akun tamu (Mode Read-Only) untuk meninjau modul aplikasi secara langsung.",
        },
      },
      {
        id: "iot-data-logger-suhu-gudang",
        title: "Prototipe IoT Data Logger Suhu Gudang (ESP32, DS18B20 & Cloud)",
        subtitle: "Karya & Prototipe · IoT, Informatics & Pharmaceutical Utility",
        categoryKey: "it-csv",
        categoryLabel: "IoT & Monitoring",
        period: "Studi Kasus 06",
        organization: "Prototipe Fungsional · Proof of Concept",
        visualType: "iot-logger",
        published: true,
        caseStudyHref: "/proyek/iot-data-logger-suhu-gudang",
        summary:
          "Perancangan sistem pemantau suhu gudang berbasis mikrokontroler ESP32 dan sensor DS18B20 yang terintegrasi ke database cloud untuk menekan biaya pengadaan serta memudahkan monitoring real-time.",
        highlights: [
          "Alur 4 tahap: akuisisi sensor DS18B20, pemrosesan ESP32 (Arduino IDE + Wi-Fi/Baterai), penyimpanan Cloud DB, dan Web Dashboard.",
          "Catatan kesiapan GxP/farmasi: kalibrasi sensor tertelusur, local buffering (ALCOA+), alarm excursion, dan dokumentasi kualifikasi.",
        ],
        standards: ["ESP32", "DS18B20", "Cloud DB", "IoT", "GxP Readiness"],
      },
    ],
    projectVisuals: {
      valtrack: {
        ...SHARED_VISUAL_PATHS.valtrack,
        alt: "Ilustrasi meja kerja editorial dengan laptop menampilkan dasbor monitoring kepatuhan CQ Enterprise di samping binder dokumen validasi dan kartu checklist",
        badge: "Live App · 21 CFR Part 11",
      },
      sterilization: {
        ...SHARED_VISUAL_PATHS.sterilization,
        alt: "Ilustrasi ruang sterilisasi autoclave baja tahan karat di laboratorium farmasi GMP dengan vial uji media fill dan sensor termokopel validasi suhu",
        badge: "Autoclave & Media Fill",
      },
      hvac: {
        ...SHARED_VISUAL_PATHS.hvac,
        alt: "Ilustrasi interior cleanroom farmasi GMP dengan panel filter HEPA di plafon, pengukur tekanan diferensial pada dinding, serta instrumen pemantau aliran udara dan partikel",
        badge: "HVAC & Cleanroom",
      },
      lifecycle: {
        ...SHARED_VISUAL_PATHS.lifecycle,
        alt: "Ilustrasi mesin produksi farmasi baja tahan karat di ruang produksi GMP dengan perangkat dokumentasi kualifikasi IQ/OQ/PQ di meja inspeksi",
        badge: "FAT/SAT · IQ/OQ/PQ",
      },
      linkedin: {
        ...SHARED_VISUAL_PATHS.linkedin,
        alt: "Ilustrasi meja kerja editorial dengan laptop menampilkan kerangka validasi sistem terkomputerisasi (CSV), GAMP 5, dan dokumentasi integritas data",
        badge: "CSV · GAMP 5 · USP <1058>",
      },
      "sql-analytics": {
        ...SHARED_VISUAL_PATHS["sql-analytics"],
        alt: "Ilustrasi layar monitor menampilkan grafik tren suhu dan kepatuhan kalibrasi berbasis SQL dan Python bersama data logger laboratorium di meja kerja",
        badge: "SQL · Python · Excel",
      },
      "iot-logger": {
        ...SHARED_VISUAL_PATHS["iot-logger"],
        alt: "Ilustrasi meja kerja editorial dengan laptop menampilkan grafik pemantauan suhu real-time di samping papan mikrokontroler ESP32 dan probe sensor DS18B20",
        badge: "ESP32 · DS18B20 · Cloud",
      },
    },
    about: {
      eyebrow: "TENTANG SAYA",
      heading:
        "Dua belas tahun menjaga kepatuhan CPOB/GMP, memadukan ketelitian validasi farmasi dengan sistem informasi.",
      paragraph1: {
        beforeSmk: "Berangkat dari fondasi Analis Kimia di ",
        smk: "SMK Chemica Bandung",
        afterSmk:
          ", saya telah berkarya lebih dari 12 tahun di industri manufaktur farmasi GMP melalui peran di ",
        rohto: "PT Rohto Laboratories Indonesia",
        meprofarm: "PT Meprofarm",
        beforeHoli: ", hingga saat ini di ",
        holi: "PT Holi Pharma",
        afterHoli:
          ". Perjalanan panjang di lingkungan produksi yang teregulasi membentuk ketajaman saya dalam menjaga standar mutu, mengelola risiko kepatuhan, serta membangun koordinasi lintas fungsi bersama QA, Produksi, Engineering, dan vendor.",
      },
      paragraph2: {
        beforeUnikom:
          "Menyadari bahwa tantangan kepatuhan farmasi modern menuntut tata kelola data yang semakin rapi dan mudah ditelusuri, saya menuntaskan pendidikan ",
        unikom:
          "S1 Teknik Informatika di Universitas Komputer Indonesia (UNIKOM)",
        afterUnikom:
          " pada November 2025. Perpaduan pengalaman praktis di bidang mutu farmasi dan pemahaman rekayasa sistem informasi inilah yang saya gunakan untuk mendorong ",
        focus: "digitalisasi data dan alur kerja validasi",
        afterFocus:
          " agar lebih terstruktur, transparan, dan siap menghadapi audit.",
      },
      readinessTitle: "Ringkasan Kesiapan & Profil Pribadi",
      educationTitle: "Pendidikan & Pelatihan",
      metrics: [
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
          value: "Digitalisasi",
          label: "Digitalisasi Data Validasi & Mutu",
          detail:
            "Mentransformasi pelacakan manual menjadi sistem digital terstruktur seperti CQ Enterprise",
          icon: "database",
        },
      ],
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
    },
    career: {
      eyebrow: "PERJALANAN KARIER",
      heading: "Pengalaman Industri Farmasi",
      intro:
        "Rekam jejak lebih dari 12 tahun menangani kualifikasi peralatan, sarana penunjang, validasi proses & sterilisasi, serta dokumentasi mutu CPOB/GMP secara berkesinambungan.",
      currentBadge: "Saat Ini",
      history: [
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
            "Menangani kualifikasi peralatan produksi, instrumen laboratorium, sarana penunjang, Process Validation, CSV, kalibrasi, serta investigasi deviasi selama 6,5 tahun.",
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
      ],
    },
    expertise: {
      eyebrow: "KOMPETENSI INTI",
      heading: "Validasi Farmasi, Kepatuhan GxP & Digitalisasi Sistem",
      intro:
        "Empat pilar kompetensi yang selaras dengan rekam jejak kualifikasi di industri farmasi CPOB/GMP serta pengembangan sistem digital dan pemantauan berbasis teknologi.",
      pillarTag: "CPOB / GMP & Sistem",
      pillars: [
        {
          number: "01",
          title: "Validasi Sterilisasi Termal & Depirogenasi",
          subtitle:
            "Perancangan protokol PQ dan verifikasi termal pada fasilitas steril dan QC",
          items: [
            "Menyusun protokol Kualifikasi Kinerja (PQ) berbasis worst-case load untuk Autoclave, Dry Heat Oven, dan Depyrogenation Tunnel.",
            "Melaksanakan pemetaan distribusi suhu ruang kosong (staggered TC) dan bermuatan, hingga uji penetrasi panas pada inti muatan.",
            "Memverifikasi letalitas sterilisasi dan reduksi pirogen menggunakan Biological Indicator (BI) dan sampel endotoksin, serta mendukung simulasi proses aseptik (Media Fill).",
          ],
          tools: [
            "PQ Protocol",
            "Thermal Mapping",
            "Heat Penetration",
            "Biological Indicator",
            "Endotoxin",
            "Autoclave · Oven · Tunnel",
          ],
        },
        {
          number: "02",
          title: "Kualifikasi Sistem Tata Udara (HVAC) & Ruang Bersih",
          subtitle:
            "Pengujian lingkungan ruang bersih lintas kelas steril dan non-steril sesuai CPOB 2024 & ISO 14644",
          items: [
            "Melakukan pemetaan suhu dan kelembapan relatif (RH), perhitungan jumlah partikel non-viabel (ISO 14644-1:2015), serta pemantauan kontaminasi mikroba viabel.",
            "Memverifikasi kaskade perbedaan tekanan (Cascade, Bubble, Sink), visualisasi pola aliran udara (Smoke Study), dan integritas filter HEPA (ISO 14644-3:2019).",
            "Menghitung Air Change per Hour (ACH), menguji Recovery Time ruangan, serta mendukung kualifikasi sarana penunjang seperti Compressed Air.",
          ],
          tools: [
            "CPOB 2024",
            "ISO 14644-1 & -3",
            "HEPA Integrity",
            "Differential Pressure",
            "Smoke Study",
            "ACH & Recovery",
          ],
        },
        {
          number: "03",
          title: "Siklus Kualifikasi Peralatan, Kalibrasi & Deviasi",
          subtitle:
            "Pengawalan mesin produksi dan instrumen laboratorium dari URS hingga operasi rutin",
          items: [
            "Mengawal siklus hidup peralatan mulai dari analisis kebutuhan (URS), FAT/SAT, hingga IQ, OQ, dan PQ pada mesin produksi (Tube Filling, Capsule Filling, Tablet Press, Blister, Stripping) serta instrumen laboratorium.",
            "Memverifikasi kesesuaian instalasi terhadap P&ID dan wiring diagram, melaksanakan kalibrasi menggunakan standar, serta mengevaluasi sertifikat kalibrasi eksternal.",
            "Menangani investigasi deviasi (RCA), perubahan pasca-perbaikan, dan koordinasi lintas fungsi bersama Engineering, QA, Produksi, serta vendor.",
          ],
          tools: [
            "URS & FAT/SAT",
            "IQ / OQ / PQ",
            "P&ID & Wiring",
            "Lab Instruments",
            "Calibration",
            "Deviation & RCA",
          ],
        },
        {
          number: "04",
          title: "CSV, Digitalisasi Sistem & Prototipe IoT",
          subtitle:
            "Kajian risiko sistem terkomputerisasi, pengembangan aplikasi monitoring, dan pemantauan suhu berbasis IoT",
          items: [
            "Menerapkan pendekatan berbasis risiko pada Computerized System Validation (CSV) mengacu pada GAMP 5 (2nd Edition), USP <1058>, dan ALCOA+ pada SCADA/BAS, mesin inspeksi visual, serta HPLC untuk mencegah over-validation.",
            "Merancang dan membangun CQ Enterprise, aplikasi web pemantauan kalibrasi, kualifikasi, validasi, dan penyusunan draf RIV otomatis yang menerapkan prinsip 21 CFR Part 11 dan GAMP 5 dalam desainnya (inisiatif pribadi, tanpa klaim lulus audit resmi).",
            "Mengembangkan prototipe IoT data logger suhu gudang berbasis ESP32, sensor DS18B20, dan basis data cloud, disertai kajian kesiapan GxP sebelum adopsi di area teregulasi.",
          ],
          tools: [
            "GAMP 5 & USP <1058>",
            "21 CFR Part 11",
            "ALCOA+",
            "CQ Enterprise",
            "ESP32 & DS18B20",
            "Cloud & SQL",
          ],
        },
      ],
      certificationsEyebrow: "SERTIFIKASI & PELATIHAN REGULASI",
      certificationsTitle: "Pelatihan Teknis & Pengembangan Kompetensi",
      certificationsNote:
        "Daftar ini hanya memuat pelatihan dan pendidikan terverifikasi. Sertifikasi pelatihan regulasi CPOB/GMP resmi dapat ditambahkan sesuai arsip sertifikat.",
      certifications: [
        {
          id: "refocus-data-analyst",
          title: "Data Analyst Course",
          issuer: "Refocus Academy Digital",
          period: "Juni 2023 - September 2023",
          focus:
            "Pengolahan data pengukuran, pembersihan data (data cleaning), serta evaluasi tren menggunakan Microsoft Excel, SQL, dan Python.",
        },
        // TODO: Tambahkan entri sertifikasi pelatihan regulasi (CPOB/GMP, ISO 14644, GAMP 5) yang telah terkonfirmasi di sini:
        // {
        //   id: "cert-cpob-example",
        //   title: "Nama Pelatihan / Sertifikasi Resmi",
        //   issuer: "Nama Lembaga Penyelenggara",
        //   period: "Bulan Tahun",
        //   focus: "Ringkasan cakupan materi regulasi atau teknis.",
        // },
      ],
    },
    insights: {
      eyebrow: "TULISAN & DISKUSI TEKNIS",
      heading: "Berbagi Praktik Validasi di LinkedIn",
      intro:
        "Ringkasan catatan lapangan dan seri diskusi profesional seputar validasi farmasi, integritas data, serta pendekatan berbasis risiko.",
      readOnLinkedinCta: "Baca & Diskusi di LinkedIn",
      items: [
        {
          id: "critical-thinking-validation",
          series: "Critical Thinking in Validation",
          title: "Menentukan Ruang Lingkup Validasi Berdasarkan Intended Use",
          summary:
            "Mengapa praktisi validasi perlu menilai risiko proses, failure mode, dan cara penggunaan alat sebelum menarik seluruh sistem ke dalam protokol yang seragam.",
          tags: ["Critical Thinking", "Risk-Based Validation", "Intended Use"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
        {
          id: "usp-1058-standalone",
          series: "Critical Thinking in Validation",
          title: "Kualifikasi Instrumen Analitik dengan USP <1058> vs. Jalur CSV",
          summary:
            "Diskusi praktis mengenai batas penerapan USP <1058> untuk instrumen standalone (seperti timbangan analitik) dibanding saat instrumen terintegrasi ke LIMS.",
          tags: ["USP <1058>", "LIMS Integration", "Data Integrity"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
        {
          id: "gamp5-cat3-overvalidation",
          series: "Critical Thinking in Validation",
          title: "GAMP 5 Kategori 3 & Cara Menghindari Over-Validation",
          summary:
            "Pelajaran dari diskusi bersama praktisi CSV tentang penerapan pendekatan ringkas untuk perangkat berbasis firmware serta pengujian proporsional pada perangkat lunak.",
          tags: ["GAMP 5 Category 3", "CSV", "Avoid Over-Validation"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
      ],
    },
    footer: {
      eyebrow: "KONTAK",
      heading: "Mari berdiskusi tentang validasi atau peluang kolaborasi.",
      description:
        "Terbuka untuk diskusi seputar peran Validation & Qualification, pemenuhan CPOB/GMP, maupun kolaborasi proyek data dan sistem pemantauan kalibrasi.",
      emailCta: "Kirim Email",
      linkedinCta: "Kunjungi LinkedIn",
      downloadCv: "Unduh CV PDF (ID)",
      emailLabel: "Email",
      copy: "Salin",
      copied: "Tersalin",
      linkedinLabel: "LinkedIn",
      locationLabel: "Lokasi",
      backToTop: "Kembali ke atas",
    },
  },

  en: {
    profile: {
      name: "Siswanto",
      title: "Validation & Qualification Specialist",
      currentRole: "Qualification Staff",
      company: "PT Holi Pharma",
      location: "Bandung Area, Indonesia",
      email: "wanyosiswanto@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/wanyosiswanto",
      linkedinActivityUrl:
        "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
      linkedinLabel: "linkedin.com/in/wanyosiswanto",
      cvPath: "/cv-siswanto-en.pdf",
      cvDownloadName: "CV-Siswanto-Validation-EN.pdf",
      portraitPath: "/images/siswanto-hero.png",
      portraitAlt:
        "Siswanto, Validation & Qualification Specialist with 12+ years of GMP pharmaceutical manufacturing experience",
      experienceYears: "12+ years",
    },
    navItems: [
      { id: "beranda", label: "HOME", href: "#beranda" },
      { id: "proyek", label: "PROJECTS", href: "#proyek" },
      { id: "tentang", label: "ABOUT", href: "#tentang" },
      { id: "pengalaman", label: "EXPERIENCE", href: "#pengalaman" },
      { id: "keahlian", label: "SKILLS", href: "#keahlian" },
      { id: "kontak", label: "CONTACT", href: "#kontak" },
    ],
    nav: {
      homeAria: "Siswanto Home",
      mainNavAria: "Main navigation",
      contactCta: "Contact Me",
      downloadCv: "Download CV PDF (EN)",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      langSwitchAria: "Select site language",
    },
    hero: {
      eyebrow: "HELLO, I'M SISWANTO",
      headlinePrefix:
        "Safeguarding pharmaceutical quality and compliance through ",
      headlineAccent: "precise",
      headlineSuffix: " validation.",
      bioPart1: "Qualification and validation specialist with ",
      bioHighlight: "12+ years of GMP experience",
      bioPart2:
        " across end-to-end systems, equipment, and data-driven quality integrity.",
      primaryCta: "View Portfolio",
      secondaryCta: "Download CV (EN)",
      scrollCue: "Scroll Down",
      statusOpen: "Open to Opportunities",
      statusRole: "Validation & Qualification Specialist · 12+ Yrs GMP",
      statusCta: "Contact Me",
    },
    works: {
      eyebrow: "PORTFOLIO & CASE STUDIES",
      heading: "Selected Projects & Initiatives",
      downloadFullCv: "Download Full CV (EN)",
      filterAria: "Filter project categories",
      categories: [
        { key: "all", label: "All" },
        { key: "it-csv", label: "IT & CSV" },
        { key: "sterilization", label: "Sterilization & Lab" },
        { key: "hvac", label: "HVAC & Utilities" },
        { key: "data-edu", label: "Data & Education" },
      ],
      readCaseStudyCta: "Read Full Case Study",
      liveDemoBadge: "Live Demo & Guest Account Available",
      honestNotePrefix: "Transparency note: ",
      closeModalAria: "Close project details",
      guestAccessTitle: "Live Demo Access (Guest Account)",
      usernameLabel: "Username",
      passwordLabel: "Password",
      copyUsernameAria: "Copy guest username",
      copyPasswordAria: "Copy guest password",
      copy: "Copy",
      copied: "Copied",
      scopeHeading: "Scope & Contributions",
      standardsHeading: "Standards & Tools",
      defaultExternalLabel: "Open Link",
      discussionNote: "Documentation & technical details available upon discussion.",
      closeButton: "Close",
    },
    projects: [
      {
        id: "validasi-sterilisasi-depirogenasi",
        title: "Thermal Sterilization & Depyrogenation Process Validation",
        subtitle:
          "Autoclave (Moist Heat) · Dry Heat Oven · Depyrogenation Tunnel (Inline)",
        categoryKey: "sterilization",
        categoryLabel: "Sterilizer",
        period: "Case Study 01",
        organization: "Sterile Manufacturing & QC · GMP / CPOB",
        visualType: "sterilization",
        caseStudyHref: "/proyek/validasi-sterilisasi-depirogenasi",
        summary:
          "Covers Performance Qualification (PQ) protocol design, empty- and loaded-chamber thermal mapping, heat penetration verification, Biological Indicator (BI) evaluation, and endotoxin challenges across Autoclaves, Dry Heat Ovens, and Depyrogenation Tunnels.",
        highlights: [
          "User Load Mapping and cycle segregation based on real worst-case production loads.",
          "Empty-chamber (staggered TC) to loaded-chamber distribution mapping and heat penetration studies.",
          "Verification of sterilization lethality & pyrogen reduction using Biological Indicators (BI) and Endotoxin Indicators.",
        ],
        standards: [
          "GMP / CPOB",
          "Thermal Mapping",
          "Heat Penetration",
          "Biological Indicator (BI)",
          "Endotoxin Challenge",
          "Autoclave · Oven · Tunnel",
        ],
      },
      {
        id: "kualifikasi-hvac-cleanroom",
        title: "HVAC System & Cleanroom Qualification",
        subtitle:
          "Sterile (Grades A-D) & Non-Sterile (E-F) · CPOB 2024 & ISO 14644",
        categoryKey: "hvac",
        categoryLabel: "Utilities",
        period: "Case Study 02",
        organization: "HVAC & Cleanroom Qualification · CPOB 2024",
        visualType: "hvac",
        caseStudyHref: "/proyek/kualifikasi-hvac-cleanroom",
        summary:
          "Cleanroom performance qualification across sterile and non-sterile grades per CPOB 2024, ISO 14644-1:2015, and ISO 14644-3:2019 covering particles, microbial monitoring, DP, HEPA integrity, smoke studies, ACH, and recovery time.",
        highlights: [
          "Temperature & RH mapping, non-viable particle counts (ISO 14644-1:2015), and viable microbial monitoring.",
          "Differential pressure verification (Cascade, Bubble, Sink), smoke studies, and HEPA filter integrity testing (ISO 14644-3:2019).",
          "Standardized Air Change per Hour (ACH) calculations and Recovery Time verification under 15-20 minutes.",
        ],
        standards: [
          "CPOB 2024",
          "ISO 14644-1:2015",
          "ISO 14644-3:2019",
          "HEPA Integrity",
          "Differential Pressure",
          "Smoke Study & ACH",
        ],
      },
      {
        id: "siklus-kualifikasi-peralatan",
        title: "Equipment Qualification Lifecycle: From URS and FAT/SAT to IQ/OQ/PQ",
        subtitle:
          "Production & Lab Equipment · Risk-Based Qualification & CSV Review",
        categoryKey: "hvac",
        categoryLabel: "Equipment",
        period: "Case Study 03",
        organization: "Equipment Qualification & Lifecycle Management",
        visualType: "lifecycle",
        caseStudyHref: "/proyek/siklus-kualifikasi-peralatan",
        summary:
          "End-to-end qualification lifecycle management for pharmaceutical production and lab equipment from URS and FAT/SAT to IQ/OQ/PQ, featuring real field lessons from a Tube Filling machine and early CSV screening.",
        highlights: [
          "Aligning URS and FAT early to catch mechanical, safety, and digital control gaps.",
          "Real Tube Filling field lesson: physical safety guarding, control firmware re-coding, and speed parameter re-justification during OQ.",
          "P&ID and wiring diagram verification, cross-functional deviation handling, and early CSV risk assessment.",
        ],
        standards: [
          "URS & FAT/SAT",
          "IQ / OQ / PQ",
          "P&ID & Wiring",
          "Hardware & Firmware",
          "CSV Assessment",
          "Deviation & RCA",
        ],
      },
      {
        id: "computerized-system-validation",
        title: "Computerized System Validation (CSV)",
        subtitle:
          "Intended Use · Risk-Based Validation · Preventing Over-Validation",
        categoryKey: "it-csv",
        categoryLabel: "CSV",
        period: "Case Study 04",
        organization: "Data Integrity & Software Compliance",
        visualType: "linkedin",
        caseStudyHref: "/proyek/computerized-system-validation",
        summary:
          "A risk-based, critical-thinking approach to scoping computerized system validation, combining hands-on field verification (SCADA/BAS, Brevetti, HPLC) with discussions among CSV practitioners.",
        highlights: [
          "Hands-on verification across SCADA/BAS (HVAC alarms), Brevetti visual inspection (firmware & access levels), and HPLC (business processes & audit trails).",
          "Complementary application of ISPE GAMP 5 (2nd Edition), USP <1058>, USP <1029>, and ALCOA+ / 21 CFR Part 11.",
          "Critical assessment to prevent over-validation: standalone vs. LIMS balances and proportional Category 5 scoping.",
        ],
        standards: [
          "ISPE GAMP 5 (2nd Ed.)",
          "USP <1058> & <1029>",
          "ALCOA+ / 21 CFR Part 11",
          "Risk-Based CSV",
          "SCADA · Brevetti · HPLC",
        ],
      },
      // --- UPCOMING DRAFT CASE STUDIES (published: false until authored) ---
      {
        id: "aseptic-process-simulation-media-fill",
        title: "Aseptic Process Simulation (Media Fill)",
        subtitle: "Aseptic Process Simulation · Separate from Equipment Sterilization",
        categoryKey: "sterilization",
        categoryLabel: "Sterilization & Lab",
        period: "Draft Case Study",
        organization: "Sterile Manufacturing · GMP / CPOB",
        visualType: "sterilization",
        published: false,
        summary:
          "Draft slot for Aseptic Process Simulation (Media Fill) covering intervention design, incubation, visual inspection, and acceptance criteria evaluation.",
        highlights: [],
        standards: ["Media Fill", "Aseptic Process", "GMP / CPOB"],
      },
      {
        id: "utility-qualification",
        title: "Utility Qualification (PW, WFI, Pure Steam & Compressed Air)",
        subtitle: "Critical Utilities · Purified Water, WFI, Pure Steam & CA",
        categoryKey: "hvac",
        categoryLabel: "Utilities",
        period: "Draft Case Study",
        organization: "Utility Qualification · GMP / CPOB",
        visualType: "hvac",
        published: false,
        summary:
          "Draft slot for pharmaceutical utility qualification covering Purified Water, WFI, Pure Steam, and Compressed Air systems.",
        highlights: [],
        standards: ["Purified Water", "WFI", "Pure Steam", "Compressed Air"],
      },
      {
        id: "cq-enterprise",
        title: "CQ Enterprise: Calibration, Qualification & Validation Monitoring System",
        subtitle: "Personal Initiative · Pharmaceutical Validation Informatics",
        categoryKey: "it-csv",
        categoryLabel: "Digitalization & Automation",
        period: "Case Study 05",
        organization: "Personal Initiative · B.Sc. Informatics Engineering",
        visualType: "valtrack",
        published: true,
        caseStudyHref: "/proyek/cq-enterprise",
        summary:
          "A web-based application built to manage schedules, execution realization, tiered document approvals, and automated Validation Master Plan (VMP / RIV) generation around data integrity principles.",
        highlights: [
          "Structured workflow from Master Data, Annual Program, and Execution Realization to Real-Time KPI Dashboard.",
          "Implements Role-Based Access Control (RBAC), Audit Trail (ALCOA+), Electronic Signatures, and Tiered Approvals.",
          "Automates draft Validation Master Plan (VMP / RIV) generation directly from annual program records.",
        ],
        standards: ["21 CFR Part 11", "GAMP 5", "ALCOA+", "RBAC", "Auto RIV"],
        cardDisclaimer:
          "Personal initiative applying 21 CFR Part 11 and GAMP 5 principles as technical design references, without claiming formal audit approval or full compliance certification.",
        fullDisclaimer:
          "Transparency note: Built independently through continuous improvement using 21 CFR Part 11 and GAMP 5 as design references, without claiming formal regulatory audit approval or full compliance certification.",
        externalUrl: "https://cq-enterprise.vercel.app/",
        externalLabel: "Open Live App",
        guestAccess: {
          username: "tamu2",
          password: "Tamu123!",
          note: "Guest account (Read-Only Mode) to explore Calibration, Qualification, and Validation modules directly.",
        },
      },
      {
        id: "iot-data-logger-suhu-gudang",
        title: "Warehouse Temperature IoT Data Logger Prototype (ESP32, DS18B20 & Cloud)",
        subtitle: "Prototype & Engineering · IoT, Informatics & Pharmaceutical Utility",
        categoryKey: "it-csv",
        categoryLabel: "IoT & Monitoring",
        period: "Case Study 06",
        organization: "Functional Prototype · Proof of Concept",
        visualType: "iot-logger",
        published: true,
        caseStudyHref: "/proyek/iot-data-logger-suhu-gudang",
        summary:
          "Designing a cost-efficient warehouse temperature monitoring system built on ESP32 microcontrollers, industrial DS18B20 sensors, and cloud databases for real-time visibility.",
        highlights: [
          "4-stage pipeline: DS18B20 temperature acquisition, ESP32 processing (Arduino IDE + Wi-Fi/Battery), Cloud DB storage, and Web Dashboard.",
          "Validation Engineer GxP readiness roadmap: traceable calibration, local buffering (ALCOA+), automated excursion alerts, and qualification.",
        ],
        standards: ["ESP32", "DS18B20", "Cloud DB", "IoT", "GxP Readiness"],
      },
    ],
    projectVisuals: {
      valtrack: {
        ...SHARED_VISUAL_PATHS.valtrack,
        alt: "Editorial workspace illustration with a laptop displaying the CQ Enterprise compliance monitoring dashboard next to a validation binder and checklist card",
        badge: "Live App · 21 CFR Part 11",
      },
      sterilization: {
        ...SHARED_VISUAL_PATHS.sterilization,
        alt: "Illustration of a stainless-steel pharmaceutical autoclave sterilization suite with sterile media-fill vials and temperature validation thermocouple sensors",
        badge: "Autoclave & Media Fill",
      },
      hvac: {
        ...SHARED_VISUAL_PATHS.hvac,
        alt: "Illustration of a GMP pharmaceutical cleanroom with ceiling HEPA filter diffusers, wall-mounted differential pressure gauge, and airflow & particle monitoring instruments",
        badge: "HVAC & Cleanroom",
      },
      lifecycle: {
        ...SHARED_VISUAL_PATHS.lifecycle,
        alt: "Illustration of stainless-steel pharmaceutical production machinery inside a GMP manufacturing room with IQ/OQ/PQ qualification documentation on an inspection table",
        badge: "FAT/SAT · IQ/OQ/PQ",
      },
      linkedin: {
        ...SHARED_VISUAL_PATHS.linkedin,
        alt: "Editorial workspace illustration with a laptop displaying Computerized System Validation (CSV), GAMP 5, and data integrity documentation",
        badge: "CSV · GAMP 5 · USP <1058>",
      },
      "sql-analytics": {
        ...SHARED_VISUAL_PATHS["sql-analytics"],
        alt: "Illustration of a studio monitor displaying SQL and Python temperature trend curves and calibration compliance charts next to a laboratory data logger",
        badge: "SQL · Python · Excel",
      },
      "iot-logger": {
        ...SHARED_VISUAL_PATHS["iot-logger"],
        alt: "Editorial workspace illustration with a laptop displaying real-time temperature monitoring curves beside an ESP32 microcontroller and industrial DS18B20 probe",
        badge: "ESP32 · DS18B20 · Cloud",
      },
    },
    about: {
      eyebrow: "ABOUT ME",
      heading:
        "Twelve years upholding GMP compliance, combining pharmaceutical validation rigor with information systems.",
      paragraph1: {
        beforeSmk:
          "Building on a Chemical Analyst vocational foundation from ",
        smk: "SMK Chemica Bandung",
        afterSmk:
          ", I have spent over 12 years in GMP-regulated pharmaceutical manufacturing across ",
        rohto: "PT Rohto Laboratories Indonesia",
        meprofarm: "PT Meprofarm",
        beforeHoli: ", and currently at ",
        holi: "PT Holi Pharma",
        afterHoli:
          ". More than a decade on the manufacturing floor shaped my discipline in quality assurance, regulatory risk management, data integrity, and cross-functional collaboration with QA, Production, Engineering, and vendors.",
      },
      paragraph2: {
        beforeUnikom:
          "Recognizing that modern pharmaceutical compliance demands structured and traceable quality records, I completed a ",
        unikom:
          "Bachelor of Informatics Engineering (S1) at Universitas Komputer Indonesia (UNIKOM)",
        afterUnikom:
          " in November 2025. Combining practical pharmaceutical quality experience with information systems engineering enables me to drive ",
        focus: "validation workflow and quality data digitalization",
        afterFocus:
          " so operations remain structured, transparent, and audit-ready.",
      },
      readinessTitle: "Profile Summary & Readiness",
      educationTitle: "Education & Training",
      metrics: [
        {
          value: "12+ Years",
          label: "GMP Pharmaceutical Manufacturing",
          detail: "Consistent validation & qualification track record since August 2014",
          icon: "shield",
        },
        {
          value: "3 Companies",
          label: "Pharmaceutical Industry Experience",
          detail: "PT Holi Pharma, PT Meprofarm, and PT Rohto Laboratories Indonesia",
          icon: "building",
        },
        {
          value: "B.Sc. + Voc.",
          label: "Informatics Engineering & Chemical Analyst",
          detail: "UNIKOM (Nov 2025), SMK Chemica Bandung & Refocus Academy (2023)",
          icon: "graduation",
        },
        {
          value: "Digitalization",
          label: "Validation & Quality Data Digitalization",
          detail:
            "Transforming manual tracking into structured digital systems such as CQ Enterprise",
          icon: "database",
        },
      ],
      education: [
        {
          institution: "Universitas Komputer Indonesia (UNIKOM)",
          program: "Bachelor of Informatics Engineering (S1)",
          period: "Graduated November 2025",
          note: "Strengthened systems engineering, SQL database design, and Computer System Validation (CSV) capabilities.",
        },
        {
          institution: "Refocus Academy Digital",
          program: "Data Analyst Course",
          period: "June 2023 – September 2023",
          note: "Focused on data processing and analysis using Microsoft Excel, SQL, and Python.",
        },
        {
          institution: "SMK Chemica Bandung",
          program: "Chemical Analyst",
          period: "Vocational High School",
          note: "Foundation in chemical laboratory analysis and industrial quality testing discipline.",
        },
      ],
      attributes: [
        {
          label: "Location",
          value: "Cisarua, West Bandung Regency, Indonesia",
        },
        {
          label: "Languages",
          value:
            "Indonesian (Native) · English (Passive: reading and understanding technical documents, SOPs, protocols, and guidelines)",
        },
        {
          label: "Mobility & Readiness",
          value:
            "Active SIM A & SIM C driver's licenses · Non-smoker · Ready for field duties per job responsibilities",
        },
      ],
    },
    career: {
      eyebrow: "CAREER JOURNEY",
      heading: "Pharmaceutical Industry Experience",
      intro:
        "Over 12 years of continuous experience executing equipment & utility qualification, process & sterilization validation, and GMP quality system documentation.",
      currentBadge: "Present",
      history: [
        {
          id: "holi-pharma",
          company: "PT Holi Pharma",
          role: "Qualification Staff",
          period: "December 2025 – Present",
          isCurrent: true,
          summary:
            "Executing and coordinating pharmaceutical equipment qualification activities while ensuring complete protocol adherence and GMP quality documentation.",
          responsibilities: [
            "Ensure all requirements for qualification and validation activities are fulfilled in accordance with applicable procedures, protocols, and GMP regulations.",
            "Execute and coordinate Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) for pharmaceutical equipment.",
            "Ensure completeness of quality documentation, execution of technical testing, evaluation of measurement results, and accurate preparation of qualification reports.",
            "Monitor qualification progress against established timelines and coordinate actively with Quality Assurance, Production, and Engineering departments.",
          ],
          tags: ["IQ / OQ / PQ", "GMP", "Quality System", "QA Coordination"],
        },
        {
          id: "meprofarm",
          company: "PT Meprofarm",
          role: "Qualification Staff",
          period: "May 2019 – November 2025",
          summary:
            "Executed and coordinated qualification of production equipment, laboratory instruments, and pharmaceutical utilities alongside Process Validation, CSV, calibration, and deviation investigations over 6.5 years.",
          responsibilities: [
            "Executed IQ/OQ/PQ qualification for production equipment (Capsule Filling, Tablet Press, Blister, Stripping), lab instruments (Climatic Chamber, Incubator, Dissolution Tester, Particle Counter), and utilities per GMP standards.",
            "Supported Process Validation and Computer System Validation (CSV), and prepared/reviewed testing protocols, qualification reports, and calibration documentation.",
            "Conducted technical testing (temperature mapping, heat penetration, supporting lab tests), analyzed root causes of technical issues with Engineering & vendors, and verified corrective resolution.",
            "Managed monthly qualification schedules, assisted with instrument calibration & external vendor certificate evaluation, and provided direct operational guidance to operators.",
          ],
          tags: [
            "IQ / OQ / PQ",
            "Process Validation",
            "CSV",
            "FAT / SAT",
            "Calibration",
            "Heat Penetration",
          ],
        },
        {
          id: "rohto",
          company: "PT Rohto Laboratories Indonesia",
          role: "Qualification Analyst",
          period: "August 2014 – March 2019",
          summary:
            "Built a strong pharmaceutical validation foundation over nearly 5 years in sterilization process validation, Media Fill, HVAC Cleanroom qualification, and environmental mapping.",
          responsibilities: [
            "Participated in sterilization process validation activities, including Media Fill aseptic process simulations, in accordance with protocols and pharmaceutical quality standards.",
            "Executed qualification of utility systems (HVAC and Compressed Air) and cleanroom environmental parameter testing to ensure GMP compliance.",
            "Conducted room mapping and temperature mapping, evaluated conformity of test result data, and prepared qualification reports accurately and on schedule.",
            "Coordinated with relevant departments to support smooth qualification and validation execution across sterile and non-sterile areas.",
          ],
          tags: [
            "Sterilization Validation",
            "Media Fill",
            "HVAC & Cleanroom",
            "Compressed Air",
            "Room Mapping",
          ],
        },
      ],
    },
    expertise: {
      eyebrow: "CORE COMPETENCIES",
      heading: "Pharmaceutical Validation, GxP Compliance & System Digitalization",
      intro:
        "Four capability pillars aligned directly with hands-on GMP qualification work and practical digitalization initiatives for pharmaceutical quality operations.",
      pillarTag: "GMP & Systems",
      pillars: [
        {
          number: "01",
          title: "Thermal Sterilization & Depyrogenation Validation",
          subtitle:
            "PQ protocol design and thermal verification across sterile and QC operations",
          items: [
            "Designing worst-case Performance Qualification (PQ) protocols for Autoclaves, Dry Heat Ovens, and inline Depyrogenation Tunnels.",
            "Executing empty-chamber (staggered thermocouple) and loaded-chamber temperature distribution mapping alongside core heat penetration tests.",
            "Verifying sterilization lethality and pyrogen reduction through Biological Indicators (BI) and endotoxin challenges, while supporting Media Fill aseptic simulations.",
          ],
          tools: [
            "PQ Protocol",
            "Thermal Mapping",
            "Heat Penetration",
            "Biological Indicator",
            "Endotoxin",
            "Autoclave · Oven · Tunnel",
          ],
        },
        {
          number: "02",
          title: "HVAC System & Cleanroom Qualification",
          subtitle:
            "Environmental qualification across sterile and non-sterile grades under CPOB 2024 and ISO 14644",
          items: [
            "Conducting temperature and relative humidity mapping, non-viable particle counts (ISO 14644-1:2015), and viable microbial monitoring.",
            "Verifying pressure cascades (Cascade, Bubble, Sink), airflow visualization (Smoke Study), and HEPA filter integrity testing (ISO 14644-3:2019).",
            "Calculating standardized Air Change per Hour (ACH), verifying room Recovery Time, and supporting utility qualifications including Compressed Air.",
          ],
          tools: [
            "CPOB 2024",
            "ISO 14644-1 & -3",
            "HEPA Integrity",
            "Differential Pressure",
            "Smoke Study",
            "ACH & Recovery",
          ],
        },
        {
          number: "03",
          title: "Equipment Qualification Lifecycle, Calibration & Deviations",
          subtitle:
            "Guiding production machinery and lab instruments from URS through routine operation",
          items: [
            "Managing end-to-end equipment qualification from URS and FAT/SAT through IQ, OQ, and PQ across production machines (Tube Filling, Capsule Filling, Tablet Press, Blister, Stripping) and laboratory instruments.",
            "Verifying field installations against P&IDs and wiring diagrams, performing reference calibration, and reviewing external calibration certificates.",
            "Handling deviation investigations (RCA), post-repair re-qualification, and cross-functional coordination with Engineering, QA, Production, and vendors.",
          ],
          tools: [
            "URS & FAT/SAT",
            "IQ / OQ / PQ",
            "P&ID & Wiring",
            "Lab Instruments",
            "Calibration",
            "Deviation & RCA",
          ],
        },
        {
          number: "04",
          title: "CSV, System Digitalization & IoT Prototyping",
          subtitle:
            "Risk-based computerized system validation, monitoring web applications, and IoT temperature logging",
          items: [
            "Applying risk-based Computerized System Validation (CSV) aligned with GAMP 5 (2nd Edition), USP <1058>, and ALCOA+ across SCADA/BAS, visual inspection systems, and HPLC to prevent over-validation.",
            "Designing and building CQ Enterprise, a web application for calibration, qualification, validation tracking, and automated VMP/RIV drafting informed by 21 CFR Part 11 and GAMP 5 principles (personal initiative, without claiming formal audit approval).",
            "Developing a functional warehouse temperature IoT data logger prototype using ESP32, DS18B20 sensors, and cloud databases, paired with a GxP readiness assessment for regulated environments.",
          ],
          tools: [
            "GAMP 5 & USP <1058>",
            "21 CFR Part 11",
            "ALCOA+",
            "CQ Enterprise",
            "ESP32 & DS18B20",
            "Cloud & SQL",
          ],
        },
      ],
      certificationsEyebrow: "CERTIFICATIONS & TRAINING",
      certificationsTitle: "Technical Training & Competency Development",
      certificationsNote:
        "This list includes only verified training and formal education. Official GMP/ISO/CPOB regulatory training certificates can be added directly from verified records.",
      certifications: [
        {
          id: "refocus-data-analyst",
          title: "Data Analyst Course",
          issuer: "Refocus Academy Digital",
          period: "June 2023 - September 2023",
          focus:
            "Measurement data processing, data cleaning, and trend evaluation using Microsoft Excel, SQL, and Python.",
        },
        // TODO: Add confirmed regulatory training certificates (CPOB/GMP, ISO 14644, GAMP 5) here:
        // {
        //   id: "cert-gmp-example",
        //   title: "Official Training / Certification Title",
        //   issuer: "Issuing Organization",
        //   period: "Month Year",
        //   focus: "Brief summary of regulatory or technical scope.",
        // },
      ],
    },
    insights: {
      eyebrow: "FEATURED WRITING & INSIGHTS",
      heading: "Sharing Validation Practices on LinkedIn",
      intro:
        "Selected field notes and professional discussion threads on pharmaceutical validation, data integrity, and risk-based thinking.",
      readOnLinkedinCta: "Read & Discuss on LinkedIn",
      items: [
        {
          id: "critical-thinking-validation",
          series: "Critical Thinking in Validation",
          title: "Scoping Validation Effort Around Intended Use",
          summary:
            "Why validation practitioners should evaluate process risk, failure modes, and actual equipment usage before applying identical protocols to every system.",
          tags: ["Critical Thinking", "Risk-Based Validation", "Intended Use"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
        {
          id: "usp-1058-standalone",
          series: "Critical Thinking in Validation",
          title: "Analytical Instrument Qualification: USP <1058> vs. CSV Path",
          summary:
            "Practical discussion on where USP <1058> suffices for standalone instruments (such as analytical balances) versus when LIMS integration warrants CSV controls.",
          tags: ["USP <1058>", "LIMS Integration", "Data Integrity"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
        {
          id: "gamp5-cat3-overvalidation",
          series: "Critical Thinking in Validation",
          title: "GAMP 5 Category 3 & Avoiding Over-Validation",
          summary:
            "Takeaways from discussions with CSV practitioners on streamlined firmware verification and keeping software testing proportional to patient and data risk.",
          tags: ["GAMP 5 Category 3", "CSV", "Avoid Over-Validation"],
          url: "https://www.linkedin.com/in/wanyosiswanto",
        },
      ],
    },
    footer: {
      eyebrow: "CONTACT",
      heading: "Let's discuss validation or collaboration opportunities.",
      description:
        "Open to discussions regarding Validation & Qualification roles, GMP compliance, or data and calibration monitoring system initiatives.",
      emailCta: "Send Email",
      linkedinCta: "Visit LinkedIn",
      downloadCv: "Download CV PDF (EN)",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied",
      linkedinLabel: "LinkedIn",
      locationLabel: "Location",
      backToTop: "Back to top",
    },
  },
};
