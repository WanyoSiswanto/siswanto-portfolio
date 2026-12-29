import type { Language } from "@/context/LanguageContext";

export interface CqFeatureCard {
  number: string;
  title: string;
  description: string;
}

export interface CqEnterpriseCopy {
  backToPortfolio: string;
  downloadCv: string;
  kicker: string;
  title: string;
  subtitle: string;
  liveCta: string;
  liveUrl: string;
  guestBox: {
    title: string;
    note: string;
    usernameLabel: string;
    passwordLabel: string;
    username: string;
    password: string;
    copy: string;
    copied: string;
  };
  metadata: {
    statusLabel: string;
    statusValue: string;
    roleLabel: string;
    roleValue: string;
    principlesLabel: string;
    principlesValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    beforeBadge: string;
    beforeTitle: string;
    beforeText: string;
    beforePoints: string[];
    afterBadge: string;
    afterTitle: string;
    afterText: string;
    afterPoints: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    items: CqFeatureCard[];
  };
  transparency: {
    eyebrow: string;
    title: string;
    body: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    flowTitle: string;
    flowDescription: string;
    screens: {
      id: "dashboard" | "program" | "kpi-audit";
      code: string;
      urlBar: string;
      title: string;
      caption: string;
      src: string;
      alt: string;
    }[];
  };
  nextNav: {
    eyebrow: string;
    ctaLabel: string;
    openAppButton: string;
    backAllStudies: string;
  };
}

export const CQ_ENTERPRISE_STUDY: Record<Language, CqEnterpriseCopy> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker:
      "Karya & Pengembangan Sistem • Pharmaceutical Validation Informatics",
    title: "CQ Enterprise: Sistem Monitoring Kalibrasi, Kualifikasi & Validasi",
    subtitle:
      "Aplikasi berbasis web untuk mengelola jadwal, realisasi, persetujuan dokumen, hingga penyusunan Rencana Induk Validasi (RIV) secara otomatis dengan menerapkan prinsip integritas data.",
    liveCta: "Lihat Aplikasi Live",
    liveUrl: "https://cq-enterprise.vercel.app/",
    guestBox: {
      title: "Akses Akun Tamu (Mode Read-Only)",
      note: "Gunakan kredensial tamu berikut untuk meninjau modul Kalibrasi, Kualifikasi, dan Validasi secara langsung tanpa mengubah data.",
      usernameLabel: "Username",
      passwordLabel: "Password",
      username: "tamu2",
      password: "Tamu123!",
      copy: "Salin",
      copied: "Tersalin",
    },
    metadata: {
      statusLabel: "Status",
      statusValue: "Pengembangan Berkelanjutan • Sudah Dapat Digunakan Reguler",
      roleLabel: "Peran",
      roleValue:
        "Perancang Sistem, Domain Expert Validasi & Pengembang Full-Stack",
      principlesLabel: "Acuan Prinsip",
      principlesValue:
        "21 CFR Part 11 • GAMP 5 • ALCOA+ (diterapkan dalam desain sistem, belum diklaim tersertifikasi atau diaudit)",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Berangkat dari kebutuhan nyata di lapangan untuk menggantikan pelacakan jadwal manual berbasis spreadsheet yang rawan tercecer, saya merancang dan membangun CQ Enterprise. Aplikasi ini menjembatani disiplin validasi farmasi dengan rekayasa perangkat lunak dengan mengintegrasikan kontrol akses, jejak audit (audit trail), tanda tangan elektronik, alur approval, serta otomatisasi penyusunan RIV (Rencana Induk Validasi) dalam satu platform.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Menyatukan pengelolaan Kalibrasi, Kualifikasi, dan Validasi dalam alur terstruktur (Master Data, Program Tahunan, Realisasi, hingga Dashboard KPI).",
        "Menerapkan kontrol akses berbasis peran (RBAC), pencatatan audit trail, tanda tangan elektronik, dan approval berjenjang yang mengacu pada prinsip 21 CFR Part 11 dan GAMP 5.",
        "Mengotomatiskan penyusunan draf Rencana Induk Validasi (RIV) langsung dari data program tahunan untuk mengurangi rekap manual yang rawan kesalahan.",
      ],
    },
    comparison: {
      eyebrow: "MASALAH YANG DISELESAIKAN",
      title: "Dari Pelacakan Manual ke Pusat Data Terstruktur",
      beforeBadge: "SEBELUM · MANUAL TRACKING",
      beforeTitle: "Tantangan di Lapangan (Spreadsheet Terpisah)",
      beforeText:
        "Jadwal kalibrasi, kualifikasi, dan validasi sering tersebar di berbagai file terpisah. Kondisi ini menyulitkan pemantauan due date, rawan menimbulkan duplikasi jadwal, menyulitkan pelacakan siapa yang mengubah data, dan memakan waktu lama saat harus menyusun ulang dokumen RIV.",
      beforePoints: [
        "File jadwal tersebar di banyak spreadsheet sehingga pemantauan tenggat tidak terpusat.",
        "Sulit melacak riwayat perubahan data dan siapa yang melakukan revisi.",
        "Rekap manual untuk menyusun dokumen Rencana Induk Validasi (RIV) memakan waktu.",
      ],
      afterBadge: "SESUDAH · CQ ENTERPRISE",
      afterTitle: "Pendekatan Solusi Terintegrasi",
      afterText:
        "Satu pusat data terstruktur (Master Data -> Program Tahunan -> Realisasi -> Dashboard KPI) dengan riwayat perubahan yang tercatat otomatis dan alur persetujuan berjenjang.",
      afterPoints: [
        "Seluruh aset, jadwal tahunan, dan realisasi eksekusi terhubung dalam satu basis data.",
        "Setiap perubahan tercatat otomatis melalui audit trail beserta identitas pengguna.",
        "Draf dokumen RIV dihasilkan langsung dari program tahunan yang sudah disetujui.",
      ],
    },
    features: {
      eyebrow: "FITUR UTAMA YANG TELAH DIKEMBANGKAN",
      title: "Enam Kapabilitas Inti CQ Enterprise",
      items: [
        {
          number: "01",
          title: "Manajemen Level Akses (Role-Based Access Control)",
          description:
            "Pembatasan hak akses dan wewenang pengguna sesuai peran di organisasi guna menjaga keamanan serta akuntabilitas data.",
        },
        {
          number: "02",
          title: "Jejak Audit (Audit Trail)",
          description:
            "Pencatatan otomatis atas setiap aktivitas perubahan data untuk mendukung ketertelusuran (traceability) dan prinsip integritas data ALCOA+.",
        },
        {
          number: "03",
          title: "Sistem Tanda Tangan Elektronik (Electronic Signature)",
          description:
            "Mekanisme persetujuan digital yang mengikat identitas pengguna pada dokumen dan realisasi kegiatan kualifikasi maupun validasi.",
        },
        {
          number: "04",
          title: "Alur Persetujuan Berjenjang (Approval Workflow)",
          description:
            "Proses peninjauan dan persetujuan terstruktur sebelum program tahunan atau realisasi dinyatakan selesai dan berlaku.",
        },
        {
          number: "05",
          title: "Penyusunan RIV Otomatis (Auto-Generated Validation Master Plan)",
          description:
            "Mengolah data program dan jadwal secara otomatis menjadi draf dokumen Rencana Induk Validasi (RIV) sehingga memangkas pekerjaan rekap manual.",
        },
        {
          number: "06",
          title: "Monitoring & Dashboard KPI",
          description:
            "Visualisasi status jadwal kalibrasi, kualifikasi, dan validasi secara real-time untuk memudahkan pengawasan dan pengambilan keputusan prioritas.",
        },
      ],
    },
    transparency: {
      eyebrow: "TRANSPARANSI STATUS & PENDEKATAN PENGEMBANGAN",
      title: "Catatan Kejujuran & Kepatuhan",
      body: "Aplikasi ini dibangun secara mandiri dengan pendekatan continuous improvement. Prinsip-prinsip 21 CFR Part 11 dan GAMP 5 diterapkan sebagai acuan desain teknis untuk mempelajari dan mendekati standar industri farmasi, namun tidak mengklaim telah melalui proses audit resmi atau sertifikasi kepatuhan penuh. Saat ini fitur-fitur inti sudah dapat digunakan secara reguler untuk kebutuhan monitoring, sembari terus disempurnakan dari sisi antarmuka dan fungsionalitas.",
    },
    gallery: {
      eyebrow: "TANGKAPAN LAYAR & ALUR SISTEM",
      title: "Antarmuka Langsung & Arsitektur CQ Enterprise",
      subtitle:
        "Tangkapan layar asli yang diambil langsung dari aplikasi live CQ Enterprise serta diagram alur data dari Master Data hingga output RIV otomatis.",
      flowTitle: "Alur Data & Kontrol Integritas CQ Enterprise",
      flowDescription:
        "Menunjukkan keterhubungan Master Data, Program Tahunan, Realisasi Eksekusi, alur Approval & Tanda Tangan Elektronik, pencatatan Audit Trail, hingga output Dashboard KPI dan RIV otomatis.",
      screens: [
        {
          id: "dashboard",
          code: "SCREEN 01",
          urlBar: "cq-enterprise.vercel.app/kategori/kualifikasi",
          title: "Tampilan Dashboard & KPI Monitoring",
          caption:
            "Ringkasan progres kalibrasi, kualifikasi, dan validasi lengkap dengan kartu KPI, tingkat kepatuhan (Compliance Rate), dan grafik status eksekusi bulanan.",
          src: "/images/thumb-cq-enterprise.png",
          alt: "Tangkapan layar asli Dashboard & KPI Monitoring CQ Enterprise menampilkan total program, compliance rate, dan status eksekusi bulanan",
        },
        {
          id: "program",
          code: "SCREEN 02",
          urlBar: "cq-enterprise.vercel.app/kategori/kualifikasi/realisasi",
          title: "Tampilan Realisasi Pelaksanaan & Status Approval",
          caption:
            "Catatan realisasi eksekusi kualifikasi lengkap dengan kode alat, nomor protokol dan laporan, PIC, status progres, serta indikator persetujuan supervisor.",
          src: "/images/cq-annual-program.png",
          alt: "Tangkapan layar asli modul Realisasi Pelaksanaan Kualifikasi CQ Enterprise menampilkan 89 catatan realisasi, status progres, dan nomor protokol",
        },
        {
          id: "kpi-audit",
          code: "SCREEN 03",
          urlBar: "cq-enterprise.vercel.app/kpi",
          title: "Tampilan Performance & KPI (Team & Plant KPI)",
          caption:
            "Analitik kepatuhan jadwal pabrik lintas modul (Kalibrasi, Kualifikasi, Validasi), rasio keterlambatan, SLA laporan, dan tren kepatuhan 12 bulan.",
          src: "/images/cq-realization-kpi.png",
          alt: "Tangkapan layar asli modul Performance & KPI CQ Enterprise menampilkan tingkat kepatuhan jadwal pabrik 92,1% dan grafik tren 12 bulan",
        },
      ],
    },
    nextNav: {
      eyebrow: "TINJAU APLIKASI SECARA LANGSUNG",
      ctaLabel: "Ingin melihat implementasi langsungnya?",
      openAppButton: "Buka CQ Enterprise",
      backAllStudies: "Kembali ke Daftar Studi Kasus",
    },
  },

  en: {
    backToPortfolio: "Back to Portfolio",
    downloadCv: "Download CV (EN)",
    kicker:
      "System Design & Engineering • Pharmaceutical Validation Informatics",
    title:
      "CQ Enterprise: Calibration, Qualification & Validation Monitoring System",
    subtitle:
      "A web-based application for managing schedules, execution realization, tiered document approvals, and automated Validation Master Plan (VMP / RIV) generation built around data integrity principles.",
    liveCta: "Open Live Application",
    liveUrl: "https://cq-enterprise.vercel.app/",
    guestBox: {
      title: "Guest Account Access (Read-Only Mode)",
      note: "Use the guest credentials below to explore Calibration, Qualification, and Validation modules directly without modifying data.",
      usernameLabel: "Username",
      passwordLabel: "Password",
      username: "tamu2",
      password: "Tamu123!",
      copy: "Copy",
      copied: "Copied",
    },
    metadata: {
      statusLabel: "Status",
      statusValue: "Continuous Development • Ready for Regular Use",
      roleLabel: "Role",
      roleValue:
        "System Architect, Validation Domain Expert & Full-Stack Developer",
      principlesLabel: "Design References",
      principlesValue:
        "21 CFR Part 11 • GAMP 5 • ALCOA+ (applied in system design; not claimed as formally audited or certified)",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "Driven by real field needs to replace fragmented spreadsheet schedule tracking, I designed and built CQ Enterprise. The application bridges pharmaceutical validation discipline with software engineering by integrating role-based access control, audit trail logging, electronic signatures, tiered approval workflows, and automated Validation Master Plan (VMP / RIV) generation in one unified platform.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "Consolidates Calibration, Qualification, and Validation tracking into one structured workflow (Master Data, Annual Program, Execution Realization, and KPI Dashboard).",
        "Implements Role-Based Access Control (RBAC), audit trail logging, electronic signatures, and tiered approvals informed by 21 CFR Part 11 and GAMP 5 principles.",
        "Automates draft Validation Master Plan (VMP / RIV) generation directly from annual program records to reduce error-prone manual compilation.",
      ],
    },
    comparison: {
      eyebrow: "PROBLEM SOLVED",
      title: "From Fragmented Spreadsheets to a Structured System",
      beforeBadge: "BEFORE · MANUAL TRACKING",
      beforeTitle: "Field Challenges (Disconnected Spreadsheets)",
      beforeText:
        "Calibration, qualification, and validation schedules are often scattered across separate files. This makes due-date monitoring difficult, increases duplicate scheduling risks, obscures who edited records, and makes compiling the Validation Master Plan (VMP / RIV) time-consuming.",
      beforePoints: [
        "Schedules split across multiple files prevent centralized due-date visibility.",
        "Limited visibility into edit history and user accountability.",
        "Manual compilation of the Validation Master Plan (VMP / RIV) consumes significant effort.",
      ],
      afterBadge: "AFTER · CQ ENTERPRISE",
      afterTitle: "Integrated Solution Approach",
      afterText:
        "One structured data hub (Master Data -> Annual Program -> Execution Realization -> KPI Dashboard) with automated change history and multi-level approval workflows.",
      afterPoints: [
        "Assets, annual plans, and execution records stay linked inside one structured database.",
        "Every data change is automatically recorded in an audit trail tied to user identity.",
        "Draft VMP / RIV documents are generated directly from approved annual programs.",
      ],
    },
    features: {
      eyebrow: "CORE DEVELOPED FEATURES",
      title: "Six Core Capabilities of CQ Enterprise",
      items: [
        {
          number: "01",
          title: "Role-Based Access Control (RBAC)",
          description:
            "Restricts user permissions and responsibilities according to organizational roles to safeguard security and data accountability.",
        },
        {
          number: "02",
          title: "Audit Trail Logging",
          description:
            "Automatically logs data modification activities to support traceability and ALCOA+ data integrity principles.",
        },
        {
          number: "03",
          title: "Electronic Signature System",
          description:
            "Digital sign-off mechanism binding user identity to qualification and validation documents and execution records.",
        },
        {
          number: "04",
          title: "Tiered Approval Workflow",
          description:
            "Structured review and sign-off stages before annual programs or execution realizations are marked complete and effective.",
        },
        {
          number: "05",
          title: "Auto-Generated Validation Master Plan (VMP / RIV)",
          description:
            "Transforms annual program and schedule records automatically into draft VMP / RIV documents, cutting down repetitive manual summaries.",
        },
        {
          number: "06",
          title: "Real-Time KPI Monitoring Dashboard",
          description:
            "Visualizes calibration, qualification, and validation schedule status in real time to support oversight and priority decisions.",
        },
      ],
    },
    transparency: {
      eyebrow: "DEVELOPMENT STATUS & TRANSPARENCY",
      title: "Honesty & Regulatory Compliance Note",
      body: "This application is independently built through continuous improvement. 21 CFR Part 11 and GAMP 5 principles are applied as technical design references to study and approach pharmaceutical industry standards, without claiming formal regulatory audit approval or full compliance certification. Core features are ready for regular monitoring use while the interface and capabilities continue to evolve.",
    },
    gallery: {
      eyebrow: "LIVE SCREENSHOTS & SYSTEM FLOW",
      title: "Live Interface & CQ Enterprise Architecture",
      subtitle:
        "Actual screenshots captured directly from the live CQ Enterprise application alongside the system data flow from Master Data to automated VMP / RIV output.",
      flowTitle: "CQ Enterprise Data Flow & Integrity Controls",
      flowDescription:
        "Illustrates how Master Data, Annual Programs, Execution Realization, Approval & E-Signatures, and Audit Trails connect to power the KPI Dashboard and automated VMP / RIV output.",
      screens: [
        {
          id: "dashboard",
          code: "SCREEN 01",
          urlBar: "cq-enterprise.vercel.app/kategori/kualifikasi",
          title: "Dashboard & KPI Monitoring View",
          caption:
            "Overview of calibration, qualification, and validation progress with KPI summary cards, Compliance Rate, and monthly execution status charts.",
          src: "/images/thumb-cq-enterprise.png",
          alt: "Live screenshot of CQ Enterprise Dashboard and KPI Monitoring showing total programs, compliance rate, and monthly execution chart",
        },
        {
          id: "program",
          code: "SCREEN 02",
          urlBar: "cq-enterprise.vercel.app/kategori/kualifikasi/realisasi",
          title: "Execution Realization & Approval Status View",
          caption:
            "Qualification execution realization records displaying equipment codes, protocol and report numbers, PIC assignments, progress stages, and supervisor approval readiness.",
          src: "/images/cq-annual-program.png",
          alt: "Live screenshot of CQ Enterprise Qualification Execution Realization module showing 89 realization records, progress statuses, and protocol numbers",
        },
        {
          id: "kpi-audit",
          code: "SCREEN 03",
          urlBar: "cq-enterprise.vercel.app/kpi",
          title: "Performance & KPI View (Team & Plant KPI)",
          caption:
            "Cross-module plant schedule compliance analytics across Calibration, Qualification, and Validation, covering overdue ratio, report SLA, and 12-month compliance trends.",
          src: "/images/cq-realization-kpi.png",
          alt: "Live screenshot of CQ Enterprise Performance and KPI module showing 92.1% plant schedule compliance and a 12-month compliance trend chart",
        },
      ],
    },
    nextNav: {
      eyebrow: "EXPLORE THE LIVE IMPLEMENTATION",
      ctaLabel: "Want to explore the live implementation?",
      openAppButton: "Open CQ Enterprise",
      backAllStudies: "Back to Case Studies",
    },
  },
};
