export interface NavItem {
  label: string;
  href: string;
}

export interface FigureItem {
  figure: string;
  label: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  summary: string;
  scope: {
    label: string;
    detail: string;
  }[];
  equipment: string;
}

export interface WorkRow {
  id: string;
  title: string;
  role: string;
  field: string;
  period: string;
  summary: string;
  responsibilities: string[];
  standards: string;
  disclaimer?: string;
  externalLink?: {
    label: string;
    href: string;
  };
  topics?: {
    title: string;
    note: string;
  }[];
}

export const PROFILE = {
  name: "Siswanto",
  role: "Validation & Qualification Specialist",
  currentOrg: "Qualification Staff, PT Holi Pharma",
  location: "Cisarua, Kabupaten Bandung Barat",
  phoneRaw: "081214625570",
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
  { label: "Profil", href: "#profil" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Karya", href: "#karya" },
  { label: "Kontak", href: "#kontak" },
];

export const KEY_FIGURES: FigureItem[] = [
  {
    figure: "12+",
    label: "Tahun di manufaktur farmasi GMP sejak 2014",
  },
  {
    figure: "3",
    label: "Perusahaan farmasi: Holi Pharma, Meprofarm, Rohto",
  },
  {
    figure: "IQ, OQ, PQ",
    label: "Sterilisasi, Media Fill, HVAC, kalibrasi, dan CSV",
  },
  {
    figure: "SQL",
    label: "S1 Teknik Informatika UNIKOM, Python, dan Excel",
  },
];

export const PROFILE_LEDGER = [
  {
    term: "Pendidikan",
    description:
      "S1 Teknik Informatika, Universitas Komputer Indonesia (lulus November 2025); Analis Kimia, SMK Chemica Bandung",
  },
  {
    term: "Pelatihan Data",
    description:
      "Data Analyst Course, Refocus Academy Digital (2023): SQL, Python, dan Spreadsheet",
  },
  {
    term: "Bahasa",
    description:
      "Indonesia (aktif); Inggris (pasif untuk membaca SOP, protokol validasi, dan pedoman regulasi)",
  },
  {
    term: "Domisili & Kesiapan",
    description:
      "Cisarua, Kabupaten Bandung Barat; SIM A dan SIM C aktif; tidak merokok",
  },
];

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    id: "peralatan-utilitas",
    title: "Kualifikasi peralatan dan utilitas",
    summary:
      "Mengawal instalasi, operasional, hingga kinerja mesin produksi serta sarana penunjang farmasi sesuai protokol GMP.",
    scope: [
      {
        label: "Siklus kualifikasi",
        detail:
          "Eksekusi dan koordinasi IQ, OQ, PQ serta dukungan FAT dan SAT bersama vendor sebelum operasional rutin",
      },
      {
        label: "Tata udara & utilitas",
        detail:
          "Kualifikasi HVAC, Cleanroom, Compressed Air System, uji integritas HEPA Filter, Differential Pressure, Airflow, dan Smoke Study",
      },
      {
        label: "Verifikasi teknis",
        detail:
          "Pembacaan dasar P&ID dan wiring diagram serta verifikasi performa peralatan pasca perbaikan",
      },
    ],
    equipment:
      "Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine, HVAC, Compressed Air System",
  },
  {
    id: "sterilisasi-lab",
    title: "Validasi sterilisasi dan laboratorium",
    summary:
      "Mengevaluasi pengujian termal dan pengujian laboratorium pendukung agar tingkat jaminan sterilitas selalu terpenuhi.",
    scope: [
      {
        label: "Pemetaan termal",
        detail:
          "Pengujian Temperature Distribution dan Heat Penetration pada Autoclave, Oven, Climatic Chamber, dan Incubator",
      },
      {
        label: "Proses aseptis & uji mikrobiologi",
        detail:
          "Penggunaan Biological Indicator (BI), pengujian endotoksin, serta dukungan Sterilization Validation dan Media Fill",
      },
      {
        label: "Instrumen laboratorium",
        detail:
          "Kualifikasi dan verifikasi kinerja alat ukur laboratorium kimia dan mikrobiologi",
      },
    ],
    equipment:
      "Autoclave, Oven, Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, Microbial Air Sampler",
  },
  {
    id: "sistem-mutu-deviasi",
    title: "Sistem mutu dan penanganan deviasi",
    summary:
      "Menjaga kelengkapan dokumen Quality System, mengelola jadwal bulanan, dan menuntaskan penyimpangan bersama lintas fungsi.",
    scope: [
      {
        label: "Dokumentasi GMP",
        detail:
          "Penyusunan dan peninjauan protokol pengujian, laporan kualifikasi, laporan validasi, dan evaluasi sertifikat kalibrasi",
      },
      {
        label: "Investigasi penyimpangan",
        detail:
          "Analisis akar permasalahan teknis serta koordinasi tindak lanjut perbaikan bersama QA, Engineering, Produksi, dan vendor",
      },
      {
        label: "Pengendalian kalibrasi",
        detail:
          "Pelaksanaan kalibrasi menggunakan standar, pemasangan sensor atau data logger, dan pengolahan data pengukuran",
      },
    ],
    equipment:
      "Standar kalibrasi suhu dan tekanan, data logger, dokumen protokol dan laporan Quality System",
  },
  {
    id: "validasi-digital-sql",
    title: "Validasi digital dan pengolahan SQL",
    summary:
      "Memadukan pemahaman Computer System Validation dengan kueri SQL, Python, dan Excel untuk pelacakan kepatuhan berbasis data.",
    scope: [
      {
        label: "Computer System Validation",
        detail:
          "Dukungan evaluasi CSV dan perancangan sistem pemantauan yang mengacu prinsip kepatuhan 21 CFR Part 11 dan GAMP 5",
      },
      {
        label: "Pengolahan basis data SQL",
        detail:
          "Penarikan, agregasi, dan penelusuran data historis jadwal kalibrasi, rekualifikasi aset, serta status deviasi menggunakan SQL",
      },
      {
        label: "Analisis tren pengukuran",
        detail:
          "Data cleaning dan evaluasi tren hasil pemetaan suhu maupun kalibrasi memakai Python dan Microsoft Excel",
      },
    ],
    equipment:
      "SQL, Python, Microsoft Excel, Spreadsheet, rancangan aplikasi web monitoring validasi",
  },
];

export const WORK_ROWS: WorkRow[] = [
  {
    id: "web-monitoring",
    title: "Web App Monitoring Kualifikasi dan Validasi",
    role: "Inisiatif pengembangan pribadi",
    field: "IT dan kepatuhan GMP",
    period: "2026",
    summary:
      "Aplikasi berbasis web untuk memantau jadwal kualifikasi peralatan, sarana penunjang, kalibrasi instrumen, dan status validasi secara terpusat.",
    responsibilities: [
      "Merancang struktur basis data SQL dan antarmuka pemantauan jatuh tempo rekualifikasi serta kalibrasi peralatan",
      "Menerapkan konsep kontrol akses berbasis peran dan pencatatan jejak perubahan (audit trail) mengacu prinsip 21 CFR Part 11 dan GAMP 5",
      "Menyediakan pelacakan status protokol, laporan, serta tindak lanjut penyimpangan agar tenggat jadwal tetap terkendali",
    ],
    standards: "Prinsip 21 CFR Part 11, GAMP 5, SQL, perancangan web",
    disclaimer:
      "Catatan transparansi: aplikasi ini merupakan sistem rancangan dan inisiatif pribadi yang dibangun dengan mengacu prinsip 21 CFR Part 11 dan GAMP 5, tanpa klaim telah melalui atau lulus audit regulasi resmi.",
  },
  {
    id: "holi-pharma",
    title: "PT Holi Pharma",
    role: "Qualification Staff",
    field: "Manufaktur farmasi",
    period: "Des 2025 hingga sekarang",
    summary:
      "Memastikan seluruh persyaratan pelaksanaan kualifikasi dan validasi peralatan farmasi terpenuhi sesuai protokol dan ketentuan GMP.",
    responsibilities: [
      "Melaksanakan dan mengoordinasikan kegiatan Installation Qualification (IQ), Operational Qualification (OQ), dan Performance Qualification (PQ) pada peralatan farmasi",
      "Memastikan kelengkapan dokumentasi mutu, pelaksanaan pengujian teknis, evaluasi hasil pengukuran, dan penyusunan laporan kualifikasi secara akurat",
      "Memantau progres kegiatan kualifikasi agar selaras dengan rencana kerja dan tenggat jadwal yang ditetapkan",
      "Berkoordinasi aktif dengan departemen Quality Assurance, Produksi, dan Engineering untuk kelancaran serta kepatuhan kegiatan kualifikasi",
    ],
    standards: "IQ, OQ, PQ, GMP Compliance, dokumentasi Quality System",
  },
  {
    id: "meprofarm",
    title: "PT Meprofarm",
    role: "Qualification Staff",
    field: "Manufaktur farmasi",
    period: "Mei 2019 hingga Nov 2025",
    summary:
      "Mengawal kualifikasi peralatan produksi, laboratorium, sarana penunjang, Process Validation, CSV, kalibrasi, serta analisis akar masalah teknis selama lebih dari enam tahun.",
    responsibilities: [
      "Melaksanakan IQ, OQ, dan PQ peralatan produksi (Capsule Filling, Tablet Press, Blister, Stripping Machine), peralatan laboratorium, dan sarana penunjang sesuai standar GMP",
      "Mendukung kegiatan Process Validation dan Computer System Validation (CSV) serta memastikan kesesuaian parameter terhadap kriteria keberterimaan",
      "Menyusun dan meninjau protokol pengujian, laporan hasil pengujian, serta dokumentasi kualifikasi dan kalibrasi sesuai tata kelola Quality System",
      "Melaksanakan pengujian teknis (temperature mapping, heat penetration, pengujian laboratorium pendukung) dan mengevaluasi hasil pengukuran secara menyeluruh",
      "Menganalisis akar permasalahan teknis, mengoordinasikan tindak lanjut perbaikan dengan Engineering dan vendor, serta mengelola jadwal kualifikasi bulanan dan arahan operasional kepada operator",
    ],
    standards: "IQ, OQ, PQ, Process Validation, CSV, Temperature Mapping, FAT dan SAT, Kalibrasi",
  },
  {
    id: "rohto",
    title: "PT Rohto Laboratories Indonesia",
    role: "Qualification Analyst",
    field: "Manufaktur farmasi",
    period: "Agu 2014 hingga Mar 2019",
    summary:
      "Menangani validasi proses sterilisasi termasuk Media Fill, kualifikasi HVAC dan Compressed Air, serta pemetaan suhu dan ruangan di lingkungan produksi steril.",
    responsibilities: [
      "Terlibat dalam kegiatan validasi proses sterilisasi, termasuk pelaksanaan Media Fill, sesuai protokol dan standar mutu industri farmasi",
      "Melaksanakan kualifikasi sarana penunjang dan sistem utilitas (HVAC dan Compressed Air) serta pengujian parameter lingkungan cleanroom sesuai persyaratan GMP",
      "Melaksanakan kegiatan room mapping dan temperature mapping serta mengevaluasi kesesuaian data hasil pengujian",
      "Menyusun dokumentasi dan laporan hasil pengujian serta kualifikasi secara tertib dan tepat waktu bersama departemen terkait",
    ],
    standards: "Sterilization Validation, Media Fill, HVAC, Compressed Air, Room Mapping",
  },
  {
    id: "edukasi-linkedin",
    title: "Seri Edukasi LinkedIn: CSV, GAMP 5, HVAC",
    role: "Berbagi pengetahuan praktisi",
    field: "Publikasi edukasi",
    period: "2026",
    summary:
      "Ringkasan praktik validasi farmasi, integritas data, pengujian ruang bersih, serta pemanfaatan SQL dan Python yang dibagikan secara berkala di LinkedIn.",
    responsibilities: [
      "Mengulas konsep praktis Computer System Validation, pendekatan berbasis risiko GAMP 5, dan pencatatan audit trail",
      "Membagikan ringkasan parameter pengujian HVAC dan Cleanroom (HEPA Integrity, Differential Pressure, Airflow, Smoke Study)",
      "Menunjukkan contoh pengolahan data jadwal kalibrasi dan pemetaan suhu dengan SQL, Python, dan Excel",
    ],
    standards: "CSV, GAMP 5, HVAC Cleanroom, SQL",
    externalLink: {
      label: "Buka aktivitas LinkedIn Siswanto",
      href: "https://www.linkedin.com/in/wanyosiswanto/recent-activity/all/",
    },
    topics: [
      {
        title: "Penerapan GAMP 5 dan 21 CFR Part 11 pada sistem pemantauan validasi",
        note: "Membahas pembagian hak akses, keutuhan rekaman elektronik, dan evaluasi risiko sistem.",
      },
      {
        title: "Parameter kunci kualifikasi HVAC dan Cleanroom",
        note: "Uji integritas HEPA, beda tekanan antar ruang, kecepatan aliran udara, dan Smoke Study.",
      },
      {
        title: "Menyusun pelacakan jadwal kalibrasi dengan SQL dan Excel",
        note: "Cara sederhana mencegah keterlambatan rekualifikasi melalui kueri status aset berkala.",
      },
    ],
  },
];
