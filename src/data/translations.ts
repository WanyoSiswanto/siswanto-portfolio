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
  phone: string;
  phoneHref: string;
  whatsappHref: string;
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
    statusCta: string;
  };
  works: {
    eyebrow: string;
    heading: string;
    downloadFullCv: string;
    filterAria: string;
    categories: { key: ProjectCategoryKey; label: string }[];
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
      refocus: string;
      afterRefocus: string;
      skills: string;
      afterSkills: string;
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
  };
  footer: {
    eyebrow: string;
    heading: string;
    description: string;
    whatsappCta: string;
    downloadCv: string;
    emailLabel: string;
    copy: string;
    copied: string;
    phoneLabel: string;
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
    src: "/images/thumb-linkedin.png",
    objectPosition: "object-center",
  },
  "sql-analytics": {
    src: "/images/thumb-sql-analytics.png",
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
      cvDownloadName: "CV-Siswanto-Validation-ID.pdf",
      portraitPath: "/images/siswanto-hero.png",
      portraitAlt:
        "Siswanto — Validation & Qualification Specialist dengan pengalaman 12+ tahun di industri manufaktur farmasi GMP",
      experienceYears: "12+ tahun",
    },
    navItems: [
      { id: "beranda", label: "BERANDA", href: "#beranda" },
      { id: "proyek", label: "PROYEK", href: "#proyek" },
      { id: "tentang", label: "TENTANG", href: "#tentang" },
      { id: "pengalaman", label: "PENGALAMAN", href: "#pengalaman" },
      { id: "kontak", label: "KONTAK", href: "#kontak" },
    ],
    nav: {
      homeAria: "Siswanto — Beranda",
      mainNavAria: "Navigasi utama",
      contactCta: "Hubungi Saya",
      downloadCv: "Unduh CV PDF (ID)",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      langSwitchAria: "Pilih bahasa situs",
    },
    hero: {
      eyebrow: "HALO, SAYA SISWANTO",
      headlinePrefix: "Menjaga mutu farmasi dengan validasi yang ",
      headlineAccent: "presisi",
      headlineSuffix: ".",
      bioPart1: "Validation & Qualification Specialist dengan ",
      bioHighlight: "12+ tahun pengalaman CPOB/GMP",
      bioPart2:
        " — mencakup IQ/OQ/PQ, validasi sterilisasi & Media Fill, HVAC cleanroom, kalibrasi, CSV, serta pengolahan data SQL.",
      primaryCta: "Lihat Portofolio",
      secondaryCta: "Unduh CV (ID)",
      scrollCue: "Scroll Down",
      statusOpen: "Terbuka Untuk Peluang",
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
        id: "webapp-monitoring-gmp",
        title: "Web App Monitoring Kualifikasi, Kalibrasi & Validasi",
        subtitle: "Live Demo · 21 CFR Part 11 & GAMP 5",
        categoryKey: "it-csv",
        categoryLabel: "IT & CSV",
        period: "2025 – Sekarang",
        organization: "Inisiatif Pribadi · Latar Belakang S1 Teknik Informatika",
        visualType: "valtrack",
        summary:
          "Aplikasi web (CQ Enterprise) yang dirancang secara mandiri untuk memantau jadwal kalibrasi instrumen, kualifikasi peralatan & sarana penunjang, serta validasi secara terpusat. Dilengkapi ringkasan KPI, Master Data, Program Tahunan, dan Realisasi Eksekusi dengan mengacu pada prinsip 21 CFR Part 11 dan GAMP 5.",
        highlights: [
          "Tiga modul terintegrasi — Kalibrasi, Kualifikasi (IQ/OQ/PQ), dan Validasi — masing-masing dilengkapi Dashboard, Master Data, Program Tahunan, dan Realisasi Eksekusi.",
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
        categoryKey: "sterilization",
        categoryLabel: "Sterilisasi & Lab",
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
        categoryKey: "hvac",
        categoryLabel: "HVAC & Utilitas",
        period: "2014 – Sekarang",
        organization:
          "PT Rohto Laboratories Indonesia, PT Meprofarm & PT Holi Pharma",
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
        categoryKey: "hvac",
        categoryLabel: "HVAC & Utilitas",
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
        categoryKey: "data-edu",
        categoryLabel: "Data & Edukasi",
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
        categoryKey: "data-edu",
        categoryLabel: "Data & Edukasi",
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
    ],
    projectVisuals: {
      valtrack: {
        ...SHARED_VISUAL_PATHS.valtrack,
        alt: "Tangkapan layar antarmuka aplikasi web CQ Enterprise menampilkan dasbor monitoring kualifikasi, tingkat kepatuhan, kartu KPI, dan grafik status eksekusi program bulanan",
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
        alt: "Ilustrasi meja kerja editorial dengan laptop menampilkan skema edukasi teknis CSV dan GAMP 5 bersama buku catatan serta gambar teknik HVAC",
        badge: "CSV · GAMP 5 · HVAC",
      },
      "sql-analytics": {
        ...SHARED_VISUAL_PATHS["sql-analytics"],
        alt: "Ilustrasi layar monitor menampilkan grafik tren suhu dan kepatuhan kalibrasi berbasis SQL dan Python bersama data logger laboratorium di meja kerja",
        badge: "SQL · Python · Excel",
      },
    },
    about: {
      eyebrow: "TENTANG SAYA",
      heading:
        "Dua belas tahun menjaga kepatuhan CPOB/GMP — memadukan ketelitian validasi farmasi dengan rekayasa data SQL & sistem.",
      paragraph1: {
        beforeSmk: "Memulai perjalanan dari latar belakang Analis Kimia di ",
        smk: "SMK Chemica Bandung",
        afterSmk:
          ", saya telah berkarya lebih dari 12 tahun di industri manufaktur farmasi GMP melalui peran di ",
        rohto: "PT Rohto Laboratories Indonesia",
        meprofarm: "PT Meprofarm",
        beforeHoli: ", hingga saat ini sebagai Qualification Staff di ",
        holi: "PT Holi Pharma",
        afterHoli:
          ". Pengalaman lapangan tersebut membentuk ketelitian saya dalam eksekusi IQ/OQ/PQ, validasi sterilisasi & Media Fill, kualifikasi HVAC cleanroom, kalibrasi, hingga koordinasi lintas fungsi bersama QA, Produksi, Engineering, dan vendor.",
      },
      paragraph2: {
        beforeUnikom:
          "Untuk menjawab kebutuhan digitalisasi mutu farmasi modern, saya menyelesaikan pendidikan ",
        unikom:
          "S1 Teknik Informatika di Universitas Komputer Indonesia (UNIKOM)",
        afterUnikom: " pada November 2025 serta pelatihan ",
        refocus: "Data Analyst Course di Refocus Academy Digital",
        afterRefocus:
          " (Juni–September 2023). Perpaduan domain GMP dengan keahlian ",
        skills: "SQL, Python, dan Microsoft Excel",
        afterSkills:
          " memungkinkan saya mengolah data pengukuran validasi, memantau jadwal kalibrasi, serta mendukung penerapan CSV berbasis prinsip 21 CFR Part 11 dan GAMP 5 secara sistematis.",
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
          value: "SQL · Python",
          label: "Pengolahan Data Validasi & Kalibrasi",
          detail: "Analisis data pengukuran & penjadwalan dengan SQL, Python, dan Excel",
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
            "Bahasa Indonesia (Native) · Bahasa Inggris (Pasif — membaca dokumen teknis, SOP, protokol & regulasi)",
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
      ],
    },
    expertise: {
      eyebrow: "KOMPETENSI INTI",
      heading: "Keahlian Validasi Farmasi & Data",
      intro:
        "Empat pilar kapabilitas utama yang memadukan standar mutu CPOB/GMP di lapangan dengan pengolahan data SQL, Python, dan Microsoft Excel.",
      pillarTag: "CPOB / GMP & Teknis",
      pillars: [
        {
          number: "01",
          title: "Kualifikasi Peralatan & Utilitas",
          subtitle:
            "Siklus menyeluruh dari FAT/SAT hingga kualifikasi rutin cleanroom",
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
          subtitle:
            "Pengujian termal, aseptik, dan kualifikasi instrumen laboratorium",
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
          subtitle:
            "Dokumentasi CPOB/GMP, pengendalian pengukuran, dan koordinasi lintas tim",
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
          subtitle:
            "Menjembatani kepatuhan GMP dengan keahlian Teknik Informatika & SQL",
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
      ],
    },
    footer: {
      eyebrow: "KONTAK",
      heading: "Mari berdiskusi tentang validasi atau peluang kolaborasi.",
      description:
        "Terbuka untuk diskusi seputar peran Validation & Qualification, pemenuhan CPOB/GMP, maupun kolaborasi proyek data dan sistem pemantauan kalibrasi.",
      whatsappCta: "Kirim WhatsApp",
      downloadCv: "Unduh CV PDF (ID)",
      emailLabel: "Email",
      copy: "Salin",
      copied: "Tersalin",
      phoneLabel: "Telepon / WhatsApp",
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
      location: "Cisarua, West Bandung Regency, Indonesia",
      phone: "081214625570",
      phoneHref: "tel:+6281214625570",
      whatsappHref:
        "https://wa.me/6281214625570?text=Hello%20Siswanto%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect.",
      email: "wanyosiswanto@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/wanyosiswanto",
      linkedinActivityUrl:
        "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
      linkedinLabel: "linkedin.com/in/wanyosiswanto",
      cvPath: "/cv-siswanto-en.pdf",
      cvDownloadName: "CV-Siswanto-Validation-EN.pdf",
      portraitPath: "/images/siswanto-hero.png",
      portraitAlt:
        "Siswanto — Validation & Qualification Specialist with 12+ years of GMP pharmaceutical manufacturing experience",
      experienceYears: "12+ years",
    },
    navItems: [
      { id: "beranda", label: "HOME", href: "#beranda" },
      { id: "proyek", label: "PROJECTS", href: "#proyek" },
      { id: "tentang", label: "ABOUT", href: "#tentang" },
      { id: "pengalaman", label: "EXPERIENCE", href: "#pengalaman" },
      { id: "kontak", label: "CONTACT", href: "#kontak" },
    ],
    nav: {
      homeAria: "Siswanto — Home",
      mainNavAria: "Main navigation",
      contactCta: "Contact Me",
      downloadCv: "Download CV PDF (EN)",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      langSwitchAria: "Select site language",
    },
    hero: {
      eyebrow: "HELLO, I AM SISWANTO",
      headlinePrefix: "Safeguarding pharma quality through ",
      headlineAccent: "precision",
      headlineSuffix: " validation.",
      bioPart1: "Validation & Qualification Specialist with ",
      bioHighlight: "12+ years of GMP manufacturing experience",
      bioPart2:
        " — covering IQ/OQ/PQ, sterilization validation & Media Fill, HVAC cleanrooms, calibration, CSV, and SQL data processing.",
      primaryCta: "View Portfolio",
      secondaryCta: "Download CV (EN)",
      scrollCue: "Scroll Down",
      statusOpen: "Open to Opportunities",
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
        id: "webapp-monitoring-gmp",
        title: "Qualification, Calibration & Validation Monitoring Web App",
        subtitle: "Live Demo · 21 CFR Part 11 & GAMP 5",
        categoryKey: "it-csv",
        categoryLabel: "IT & CSV",
        period: "2025 – Present",
        organization: "Personal Initiative · B.Sc. Informatics Engineering",
        visualType: "valtrack",
        summary:
          "A self-designed web application (CQ Enterprise) built to centrally monitor instrument calibration schedules, equipment & utility qualification, and validation activities. Features KPI summaries, Master Data, Annual Programs, and Execution Realization designed with reference to 21 CFR Part 11 and GAMP 5 principles.",
        highlights: [
          "Three integrated modules — Calibration, Qualification (IQ/OQ/PQ), and Validation — each equipped with Dashboard, Master Data, Annual Program, and Execution Realization.",
          "Monthly execution progress tracking, Compliance Rate overview, and automated indicators for Due Soon, In Progress, and Overdue schedules.",
          "Implements 21 CFR Part 11 data integrity concepts & GAMP 5 risk-based thinking: role-based access control (including Read-Only Guest Mode), audit trail logging, and SQL database structure.",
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
          "Personal design & initiative (built with reference to 21 CFR Part 11 & GAMP 5 principles, without claiming regulatory audit approval).",
        fullDisclaimer:
          "Transparency note: This application is a personal design and initiative built with reference to 21 CFR Part 11 and GAMP 5 principles, without claiming to have undergone or passed formal regulatory audits.",
        externalUrl: "https://cq-enterprise.vercel.app",
        externalLabel: "Open Monitoring System",
        guestAccess: {
          username: "tamu2",
          password: "Tamu123!",
          note: "Guest account (Read-Only Mode) to explore the live interface and modules directly.",
        },
      },
      {
        id: "sterilisasi-media-fill",
        title: "Sterilization Process Validation & Media Fill",
        subtitle: "Sterilization · Autoclave, Oven & Lab Evaluation",
        categoryKey: "sterilization",
        categoryLabel: "Sterilization & Lab",
        period: "2014 – 2025",
        organization: "PT Rohto Laboratories Indonesia & PT Meprofarm",
        visualType: "sterilization",
        summary:
          "Execution of thermal sterilization validation for Autoclaves and Ovens alongside aseptic process simulations (Media Fill) in accordance with GMP protocols. Covers temperature distribution mapping, heat penetration studies, Biological Indicator (BI) placement, and Endotoxin test evaluation.",
        highlights: [
          "Executed Temperature Distribution and Heat Penetration Tests using calibrated thermocouple sensors and data loggers across sterilization cycles.",
          "Actively participated in Media Fill (aseptic process simulation) execution and monitored critical parameters against acceptance criteria.",
          "Evaluated Biological Indicator (BI) and Endotoxin Test results, and prepared accurate validation reports to uphold pharmaceutical quality standards.",
        ],
        standards: [
          "Sterilization Validation",
          "Media Fill",
          "Heat Penetration",
          "Biological Indicator (BI)",
          "Endotoxin Test",
          "GMP",
        ],
      },
      {
        id: "hvac-cleanroom-utilitas",
        title: "HVAC, Cleanroom & Compressed Air Qualification",
        subtitle: "Utilities · HEPA, DP, Airflow & Smoke Study",
        categoryKey: "hvac",
        categoryLabel: "HVAC & Utilities",
        period: "2014 – Present",
        organization:
          "PT Rohto Laboratories Indonesia, PT Meprofarm & PT Holi Pharma",
        visualType: "hvac",
        summary:
          "Qualification of HVAC systems, Cleanrooms, and Compressed Air Systems to maintain pressure cascades, particulate cleanliness, and room thermal stability in compliance with GMP requirements.",
        highlights: [
          "Performed HEPA Filter Integrity testing, Differential Pressure (DP), Airflow velocity & volume measurements, and airflow visualization (Smoke Study).",
          "Conducted periodic Room Mapping and Temperature Mapping using calibrated data loggers and evaluated conformity across critical points.",
          "Monitored cleanroom environmental parameters with Particle Counters and Microbial Air Samplers to verify sustained room classification.",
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
        title: "Equipment IQ/OQ/PQ & FAT/SAT Qualification Lifecycle",
        subtitle: "Production & Lab Equipment · Cross-Functional Coordination",
        categoryKey: "hvac",
        categoryLabel: "HVAC & Utilities",
        period: "2019 – Present",
        organization: "PT Meprofarm & PT Holi Pharma",
        visualType: "lifecycle",
        summary:
          "End-to-end qualification lifecycle execution from Factory Acceptance Test (FAT) and Site Acceptance Test (SAT) through Installation, Operational, and Performance Qualification (IQ/OQ/PQ) across pharmaceutical production machinery and laboratory instruments.",
        highlights: [
          "Qualified core production equipment: Capsule Filling, Tablet Press, Blister Packaging, and Stripping Machines in compliance with GMP protocols.",
          "Qualified laboratory instruments: Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, and Microbial Air Sampler.",
          "Basic reading of P&ID and wiring diagrams, post-repair performance verification, root-cause deviation follow-up with Engineering & vendors, and QA/Production coordination.",
        ],
        standards: [
          "IQ / OQ / PQ",
          "FAT / SAT",
          "Process Validation",
          "P&ID & Wiring",
          "Deviation & RCA",
          "GMP",
        ],
      },
      {
        id: "seri-edukasi-linkedin",
        title: "LinkedIn Educational Series: CSV, GAMP 5 & HVAC",
        subtitle: "Technical Publishing · Sharing Pharma Validation Practices",
        categoryKey: "data-edu",
        categoryLabel: "Data & Education",
        period: "Ongoing",
        organization: "Independent Publication · linkedin.com/in/wanyosiswanto",
        visualType: "linkedin",
        summary:
          "An educational LinkedIn series distilling practical Computer System Validation (CSV), GAMP 5 & 21 CFR Part 11 risk-based approaches, and key HVAC Cleanroom qualification parameters for pharmaceutical practitioners.",
        highlights: [
          "Explores CSV fundamentals, ALCOA+ data integrity, and applying GAMP 5 principles to equipment monitoring and computerized systems.",
          "Covers practical HVAC qualification essentials: HEPA Filter Integrity, Differential Pressure (DP) cascades, Airflow, and Smoke Studies.",
          "Shares workflows for processing calibration logs and qualification records using SQL, Python, and Microsoft Excel to accelerate trend evaluation.",
        ],
        standards: ["CSV", "GAMP 5", "HVAC", "21 CFR Part 11", "GMP Education"],
        externalUrl:
          "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
        externalLabel: "View Activity & Posts on LinkedIn",
      },
      {
        id: "analisis-kalibrasi-sql-python",
        title: "SQL & Python Calibration & Requalification Analytics",
        subtitle: "Data Analytics · SQL, Python & Microsoft Excel",
        categoryKey: "data-edu",
        categoryLabel: "Data & Education",
        period: "2023 – Present",
        organization: "Applied Analytics · Refocus Academy & UNIKOM Graduate",
        visualType: "sql-analytics",
        summary:
          "Leveraging SQL, Python, and Microsoft Excel for data cleaning, calibration certificate evaluation, monthly requalification schedule tracking, and anomaly detection across test data logger trends.",
        highlights: [
          "Structured SQL queries to categorize instrument calibration statuses, flag upcoming due dates, and maintain consistent historical records.",
          "Python scripts and Microsoft Excel workflows to process hundreds of sensor/data logger readings from Temperature & Room Mapping studies.",
          "Supports on-time monthly qualification scheduling and structured evaluation of external vendor calibration certificates.",
        ],
        standards: [
          "SQL",
          "Python",
          "Microsoft Excel",
          "Data Cleaning",
          "Calibration",
          "Trend Analysis",
        ],
      },
    ],
    projectVisuals: {
      valtrack: {
        ...SHARED_VISUAL_PATHS.valtrack,
        alt: "Screenshot of CQ Enterprise web application showing qualification monitoring dashboard, compliance rate, KPI cards, and monthly program execution status chart",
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
        alt: "Editorial workspace illustration with a laptop displaying CSV and GAMP 5 technical education slides alongside a notebook and HVAC technical schematics",
        badge: "CSV · GAMP 5 · HVAC",
      },
      "sql-analytics": {
        ...SHARED_VISUAL_PATHS["sql-analytics"],
        alt: "Illustration of a studio monitor displaying SQL and Python temperature trend curves and calibration compliance charts next to a laboratory data logger",
        badge: "SQL · Python · Excel",
      },
    },
    about: {
      eyebrow: "ABOUT ME",
      heading:
        "Twelve years upholding GMP compliance — combining pharmaceutical validation rigor with SQL & systems engineering.",
      paragraph1: {
        beforeSmk:
          "Starting from a Chemical Analyst vocational foundation at ",
        smk: "SMK Chemica Bandung",
        afterSmk:
          ", I have spent over 12 years in GMP pharmaceutical manufacturing across roles at ",
        rohto: "PT Rohto Laboratories Indonesia",
        meprofarm: "PT Meprofarm",
        beforeHoli: ", and currently as Qualification Staff at ",
        holi: "PT Holi Pharma",
        afterHoli:
          ". Hands-on field execution shaped my attention to detail across IQ/OQ/PQ, sterilization validation & Media Fill, HVAC cleanroom qualification, calibration, and cross-functional coordination with QA, Production, Engineering, and vendors.",
      },
      paragraph2: {
        beforeUnikom:
          "To bridge modern pharmaceutical quality digitalization, I completed my ",
        unikom:
          "Bachelor of Informatics Engineering (S1) at Universitas Komputer Indonesia (UNIKOM)",
        afterUnikom: " in November 2025 alongside the ",
        refocus: "Data Analyst Course at Refocus Academy Digital",
        afterRefocus:
          " (June–September 2023). Combining GMP domain depth with ",
        skills: "SQL, Python, and Microsoft Excel",
        afterSkills:
          " enables me to process validation measurement data, track calibration schedules, and support CSV initiatives grounded in 21 CFR Part 11 and GAMP 5 principles.",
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
          value: "SQL · Python",
          label: "Validation & Calibration Data Processing",
          detail: "Measurement data analysis & schedule tracking with SQL, Python, and Excel",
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
            "Indonesian (Native) · English (Passive — reading & understanding technical documents, SOPs, protocols & guidelines)",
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
            "Led qualification of production equipment, laboratory instruments, and pharmaceutical utilities alongside Process Validation, CSV, calibration, and deviation investigations for 6.5 years.",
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
      heading: "Pharmaceutical Validation & Data Expertise",
      intro:
        "Four core capability pillars uniting hands-on GMP quality standards in the field with SQL, Python, and Microsoft Excel data processing.",
      pillarTag: "GMP & Technical",
      pillars: [
        {
          number: "01",
          title: "Equipment & Utility Qualification",
          subtitle:
            "Full lifecycle from FAT/SAT through routine cleanroom qualification",
          items: [
            "Installation Qualification (IQ), Operational Qualification (OQ), Performance Qualification (PQ), as well as FAT & SAT.",
            "HVAC, Cleanroom, and Compressed Air System qualification: HEPA Filter Integrity, Differential Pressure (DP), Airflow, Smoke Study, Room & Temperature Mapping.",
            "Production equipment qualification (Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine), post-repair performance verification, and basic P&ID & wiring diagram reading.",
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
          title: "Sterilization & Laboratory Validation",
          subtitle:
            "Thermal testing, aseptic simulation, and laboratory instrument qualification",
          items: [
            "Process Validation and Sterilization Validation (Autoclave & Oven): Temperature Distribution and Heat Penetration Testing.",
            "Media Fill (aseptic process simulation) execution and evaluation of Biological Indicator (BI) and Endotoxin Test results.",
            "Laboratory instrument qualification: Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, and Microbial Air Sampler.",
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
          title: "Quality System, Calibration & Deviation Control",
          subtitle:
            "GMP documentation, measurement control, and cross-functional coordination",
          items: [
            "Preparation and review of qualification protocols, validation reports, and Quality System compliance documentation under GMP governance.",
            "Calibration execution using reference standards, sensor & data logger setup, external calibration certificate evaluation, and measurement data processing.",
            "Deviation root-cause analysis (RCA) & corrective follow-ups, monthly schedule management, and cross-departmental coordination with QA, Production, Engineering, vendors, and operators.",
          ],
          tools: [
            "GMP Compliance",
            "Calibration",
            "Data Logger",
            "Deviation & RCA",
            "Schedule Control",
            "Cross-Functional",
          ],
        },
        {
          number: "04",
          title: "Computer System Validation (CSV) & Data Analytics",
          subtitle:
            "Bridging GMP compliance with Informatics Engineering & SQL skills",
          items: [
            "Computer System Validation (CSV) grounded in 21 CFR Part 11 data integrity principles and GAMP 5 risk-based methodology.",
            "Measurement data processing, data cleaning, and validation/calibration trend evaluation using SQL, Python, and Microsoft Excel.",
            "Personal web application development for monitoring qualification, calibration, and validation schedules, plus technical knowledge sharing on LinkedIn.",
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
      ],
    },
    footer: {
      eyebrow: "CONTACT",
      heading: "Let's discuss validation or collaboration opportunities.",
      description:
        "Open to discussions regarding Validation & Qualification roles, GMP compliance, or data and calibration monitoring system initiatives.",
      whatsappCta: "Message on WhatsApp",
      downloadCv: "Download CV PDF (EN)",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied",
      phoneLabel: "Phone / WhatsApp",
      linkedinLabel: "LinkedIn",
      locationLabel: "Location",
      backToTop: "Back to top",
    },
  },
};
