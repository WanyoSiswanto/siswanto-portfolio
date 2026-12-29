import type { Language } from "@/context/LanguageContext";

export interface CsvFieldExperience {
  number: string;
  title: string;
  scopeLabel: string;
  scope: string;
  focusLabel: string;
  focus: string;
  tag: string;
}

export interface GampCategoryItem {
  code: string;
  name: string;
  summary: string;
}

export interface CriticalCaseItem {
  number: string;
  title: string;
  points: { label: string; text: string }[];
  takeawayLabel: string;
  takeaway: string;
}

export interface CsvCaseStudyCopy {
  backToPortfolio: string;
  downloadCv: string;
  kicker: string;
  title: string;
  subtitle: string;
  metadata: {
    experienceLabel: string;
    experienceValue: string;
    referencesLabel: string;
    referencesValue: string;
    approachLabel: string;
    approachValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  fieldExperience: {
    eyebrow: string;
    title: string;
    items: CsvFieldExperience[];
  };
  framework: {
    eyebrow: string;
    title: string;
    intro: string;
    categoriesTitle: string;
    categories: GampCategoryItem[];
    criticalNote: string;
  };
  criticalThinking: {
    eyebrow: string;
    badge: string;
    title: string;
    subtitle: string;
    cases: CriticalCaseItem[];
  };
  visuals: {
    eyebrow: string;
    title: string;
    items: {
      id: "same-tool" | "risk-proportionality";
      code: string;
      title: string;
      description: string;
    }[];
  };
  nextNav: {
    eyebrow: string;
    ctaLabel: string;
    prevStudyButton: string;
    backAllProjects: string;
  };
}

export const CSV_CASE_STUDY: Record<Language, CsvCaseStudyCopy> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker:
      "Studi Kasus & Perspektif Validasi • Data Integrity & Software Compliance",
    title: "Computerized System Validation (CSV)",
    subtitle:
      "Pendekatan berbasis risiko dan berpikir kritis dalam menentukan ruang lingkup validasi sistem terkomputerisasi, menggabungkan pengalaman praktis lapangan serta diskusi bersama praktisi CSV.",
    metadata: {
      experienceLabel: "Cakupan Pengalaman",
      experienceValue:
        "SCADA/BAS (HVAC Control) • Visual Inspection Machine (Brevetti) • HPLC System",
      referencesLabel: "Referensi Utama",
      referencesValue:
        "ISPE GAMP 5 (2nd Edition) • USP <1058> • USP <1029> • ALCOA+ / 21 CFR Part 11",
      approachLabel: "Fokus Pendekatan",
      approachValue:
        "Intended Use • Risk-Based Validation • Mencegah Over-Validation",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Saya tidak mengklaim telah menangani siklus CSV end-to-end untuk seluruh jenis sistem enterprise. Namun, melalui pengalaman verifikasi fungsi kritis di lapangan dan diskusi mendalam bersama para praktisi CSV di LinkedIn, saya membangun cara pandang yang realistis: validasi tidak boleh kaku pada label kategori semata, melainkan berpijak pada tujuan penggunaan (intended use), risiko terhadap mutu produk serta integritas data, dan referensi regulasi yang paling relevan.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Verifikasi praktis fungsi kritis pada SCADA/BAS (alarm HVAC), Brevetti visual inspection (access level & firmware), dan HPLC (business process & audit trail).",
        "Penerapan kerangka saling melengkapi antara ISPE GAMP 5 (2nd Ed.), USP <1058>, USP <1029>, dan ALCOA+ / 21 CFR Part 11.",
        "Penentuan strategi validasi proporsional berbasis risiko dan intended use untuk mencegah over-validation.",
      ],
    },
    fieldExperience: {
      eyebrow: "PENGALAMAN PRAKTIS DI LAPANGAN",
      title: "Tiga Ruang Lingkup Verifikasi Nyata",
      items: [
        {
          number: "01",
          title: "SCADA / BAS (Pengendali Sistem HVAC)",
          scopeLabel: "Cakupan Uji",
          scope:
            "Verifikasi fungsi normal aplikasi dan perangkat lunak pengendali tata udara.",
          focusLabel: "Fokus Kritis",
          focus:
            "Memastikan sistem alarm bekerja sesuai batas yang ditetapkan, termasuk menguji skenario saat parameter melewati batas agar alarm benar-benar terpicu dan terbaca dengan tepat.",
          tag: "Alarm & Control Verification",
        },
        {
          number: "02",
          title: "Mesin Inspeksi Visual Ampul (Brevetti)",
          scopeLabel: "Cakupan Uji",
          scope:
            "Pemeriksaan access level (tingkatan hak akses pengguna) dan verifikasi kegunaan fungsi sistem.",
          focusLabel: "Pendekatan",
          focus:
            "Karena dikendalikan oleh firmware bawaan alat, sistem ini ditangani dengan pendekatan lebih ringkas (mengacu pada karakteristik Kategori 3) tanpa membebani dokumentasi secara berlebihan.",
          tag: "Firmware & Access Control",
        },
        {
          number: "03",
          title: "Sistem HPLC (Laboratorium QC)",
          scopeLabel: "Cakupan Uji",
          scope:
            "Pengujian alur proses bisnis (business process) secara menyeluruh dari sisi pengguna.",
          focusLabel: "Fokus Kritis",
          focus:
            "Verifikasi setiap access level hingga pemeriksaan fitur audit trail guna menjaga integritas data hasil pengujian laboratorium.",
          tag: "Audit Trail & Data Integrity",
        },
      ],
    },
    framework: {
      eyebrow: "KERANGKA REFERENSI & KATEGORI PERANGKAT LUNAK",
      title: "Menggunakan Referensi Secara Saling Melengkapi",
      intro:
        "Dalam praktiknya, pemahaman CSV sangat luas dan tidak dapat bersandar pada satu dokumen saja. Referensi seperti ISPE GAMP 5 (2nd Edition), USP <1058> (kualifikasi instrumen analitik), dan USP <1029> perlu digunakan secara saling melengkapi.",
      categoriesTitle: "Catatan Kategori GAMP 5 (1, 3, 4, 5)",
      categories: [
        {
          code: "CAT 1",
          name: "Infrastructure Software",
          summary:
            "Sistem operasi, database engine, dan komponen infrastruktur dasar yang dikelola lewat kontrol TI.",
        },
        {
          code: "CAT 3",
          name: "Non-configured Software",
          summary:
            "Perangkat lunak standar atau firmware bawaan alat yang digunakan apa adanya sesuai fungsi pabrik.",
        },
        {
          code: "CAT 4",
          name: "Configured Software",
          summary:
            "Perangkat lunak yang dikonfigurasi mengikuti alur bisnis pengguna (misalnya LIMS, SCADA, atau sistem kromatografi).",
        },
        {
          code: "CAT 5",
          name: "Custom Software",
          summary:
            "Aplikasi atau kode khusus yang dikembangkan sendiri untuk memenuhi kebutuhan proses spesifik.",
        },
      ],
      criticalNote:
        "Sebagai engineer, penentuan strategi validasi tidak boleh terpaku kaku pada nomor kategori. Failure mode, kematangan sistem, dan intended use jauh lebih menentukan besarnya upaya pengujian.",
    },
    criticalThinking: {
      eyebrow: "BERPIKIR KRITIS",
      badge: "DISKUSI PRAKTISI CSV LINKEDIN",
      title: "Mencegah Over-Validation Melalui Kajian Risiko",
      subtitle:
        "Intisari pembelajaran dari diskusi bersama para praktisi CSV mengenai bagaimana menentukan ruang lingkup pengujian yang proporsional.",
      cases: [
        {
          number: "01",
          title: "Timbangan Standalone vs. Terintegrasi LIMS",
          points: [
            {
              label: "Jika berdiri sendiri (Standalone)",
              text: "Secara umum sering diasosiasikan dengan Kategori 3. Namun jika dikaji melalui USP <1058>, timbangan tersebut cukup diselesaikan melalui kualifikasi alat (IQ-OQ-PQ) di awal tanpa perlu ditarik ke skema CSV yang kompleks.",
            },
            {
              label: "Jika terhubung ke LIMS (Integrated)",
              text: "Begitu data langsung mengalir ke sistem manajemen informasi laboratorium (LIMS), kompleksitas konfigurasi dan risiko integritas datanya meningkat sehingga lebih tepat dikaji sebagai Kategori 4.",
            },
          ],
          takeawayLabel: "Intinya",
          takeaway:
            "Alat yang sama dapat memiliki strategi validasi berbeda bergantung pada cara pemakaian dan integrasinya.",
        },
        {
          number: "02",
          title: "Jebakan V-Model pada Kategori 5",
          points: [
            {
              label: "Asumsi umum di lapangan",
              text: "Banyak tim langsung membayangkan V-Model lengkap yang sangat berat setiap kali mendengar istilah Kategori 5 atau adanya custom code.",
            },
            {
              label: "Evaluasi berbasis risiko",
              text: "Jika kode tambahan tersebut bersifat sederhana dan tidak berdampak kritis terhadap mutu produk, keselamatan pasien, atau integritas data, validasi berlebihan justru membuang waktu dan sumber daya (over-validation).",
            },
          ],
          takeawayLabel: "Intinya",
          takeaway:
            "Pengujian dan dokumentasi harus selalu proporsional terhadap tingkat risikonya (risk-based), bukan meniru diagram template secara kaku.",
        },
      ],
    },
    visuals: {
      eyebrow: "VISUALISASI KONSEP & RISIKO",
      title: "Ilustrasi Ruang Lingkup & Proporsionalitas Pengujian",
      items: [
        {
          id: "same-tool",
          code: "5A",
          title: "Perbandingan Same Tool, Different Scope",
          description:
            "Visualisasi timbangan standalone (jalur kualifikasi IQ-OQ-PQ berdasarkan USP <1058>) dibanding timbangan yang terintegrasi ke LIMS (jalur CSV Kategori 4 dengan kontrol access level dan audit trail).",
        },
        {
          id: "risk-proportionality",
          code: "5B",
          title: "Skema Proporsionalitas Risiko (GAMP Kategori 1, 3, 4, 5)",
          description:
            "Menggambarkan peningkatan kompleksitas pengujian seiring naiknya risiko intended use, dengan prinsip Critical Thinking First untuk menghindari over-validation.",
        },
      ],
    },
    nextNav: {
      eyebrow: "NAVIGASI STUDI KASUS",
      ctaLabel: "Kembali ke Beranda Portofolio atau Lanjut ke Proyek Lainnya",
      prevStudyButton: "Studi Kasus Sebelumnya",
      backAllProjects: "Kembali ke Semua Proyek",
    },
  },

  en: {
    backToPortfolio: "Back to Portfolio",
    downloadCv: "Download CV (EN)",
    kicker:
      "Validation Case Study & Perspective • Data Integrity & Software Compliance",
    title: "Computerized System Validation (CSV)",
    subtitle:
      "A risk-based, critical-thinking approach to scoping computerized system validation, combining hands-on field verification with discussions among CSV practitioners.",
    metadata: {
      experienceLabel: "Field Scope",
      experienceValue:
        "SCADA/BAS (HVAC Control) • Visual Inspection Machine (Brevetti) • HPLC System",
      referencesLabel: "Key References",
      referencesValue:
        "ISPE GAMP 5 (2nd Edition) • USP <1058> • USP <1029> • ALCOA+ / 21 CFR Part 11",
      approachLabel: "Core Focus",
      approachValue:
        "Intended Use • Risk-Based Validation • Preventing Over-Validation",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "I do not claim to have managed end-to-end CSV lifecycles across every type of enterprise system. Through hands-on verification of critical functions in the field and in-depth discussions with CSV practitioners on LinkedIn, I built a grounded perspective: validation must never rely rigidly on category labels alone, but on intended use, risks to product quality and data integrity, and the most applicable regulatory references.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "Hands-on verification of critical functions across SCADA/BAS (HVAC alarms), Brevetti visual inspection (access levels & firmware), and HPLC (business process & audit trails).",
        "Complementary application of ISPE GAMP 5 (2nd Ed.), USP <1058>, USP <1029>, and ALCOA+ / 21 CFR Part 11.",
        "Proportional, risk-based scoping centered on intended use to avoid over-validation.",
      ],
    },
    fieldExperience: {
      eyebrow: "HANDS-ON FIELD EXPERIENCE",
      title: "Three Real Verification Scopes",
      items: [
        {
          number: "01",
          title: "SCADA / BAS (HVAC Control System)",
          scopeLabel: "Testing Scope",
          scope:
            "Verification of normal operating functions across the HVAC control software application.",
          focusLabel: "Critical Focus",
          focus:
            "Confirming alarm functions operate per configured setpoints, including out-of-limit challenge scenarios to ensure alarms trigger and log accurately.",
          tag: "Alarm & Control Verification",
        },
        {
          number: "02",
          title: "Ampoule Visual Inspection Machine (Brevetti)",
          scopeLabel: "Testing Scope",
          scope:
            "Checking user access levels and verifying core system usability functions.",
          focusLabel: "Approach",
          focus:
            "Because the machine runs on built-in OEM firmware, verification followed a streamlined Category 3 style approach without creating unnecessary documentation overhead.",
          tag: "Firmware & Access Control",
        },
        {
          number: "03",
          title: "HPLC System (QC Laboratory)",
          scopeLabel: "Testing Scope",
          scope:
            "End-to-end user business process testing across routine analytical workflows.",
          focusLabel: "Critical Focus",
          focus:
            "Verifying each user access level through audit trail checks to safeguard laboratory testing data integrity.",
          tag: "Audit Trail & Data Integrity",
        },
      ],
    },
    framework: {
      eyebrow: "REFERENCE FRAMEWORK & SOFTWARE CATEGORIES",
      title: "Applying Complementary Regulatory References",
      intro:
        "In practice, CSV spans a wide spectrum and cannot rely on a single guideline. References such as ISPE GAMP 5 (2nd Edition), USP <1058> (analytical instrument qualification), and USP <1029> work best when applied together.",
      categoriesTitle: "GAMP 5 Categories Overview (1, 3, 4, 5)",
      categories: [
        {
          code: "CAT 1",
          name: "Infrastructure Software",
          summary:
            "Operating systems, database engines, and foundational IT infrastructure managed through IT controls.",
        },
        {
          code: "CAT 3",
          name: "Non-configured Software",
          summary:
            "Standard off-the-shelf software or OEM instrument firmware used as supplied.",
        },
        {
          code: "CAT 4",
          name: "Configured Software",
          summary:
            "Software configured to match user business processes (such as LIMS, SCADA, or chromatography systems).",
        },
        {
          code: "CAT 5",
          name: "Custom Software",
          summary:
            "Bespoke applications or custom code developed to fulfill specific operational requirements.",
        },
      ],
      criticalNote:
        "As an engineer, validation strategy should never hinge rigidly on a category number. Failure modes, system maturity, and intended use carry far greater weight in determining testing effort.",
    },
    criticalThinking: {
      eyebrow: "CRITICAL THINKING",
      badge: "LINKEDIN CSV PRACTITIONER DISCUSSIONS",
      title: "Preventing Over-Validation Through Risk Assessment",
      subtitle:
        "Key insights distilled from discussions with CSV experts on keeping validation scope proportional to actual risk.",
      cases: [
        {
          number: "01",
          title: "Standalone Balance vs. LIMS-Integrated Balance",
          points: [
            {
              label: "When Standalone",
              text: "Often associated with Category 3. However, when evaluated under USP <1058>, qualification can be satisfied through instrument IQ-OQ-PQ without pulling it into a heavy CSV lifecycle.",
            },
            {
              label: "When Integrated with LIMS",
              text: "Once readings flow directly into a Laboratory Information Management System (LIMS), configuration complexity and data integrity risks increase, making a Category 4 assessment more appropriate.",
            },
          ],
          takeawayLabel: "Key Point",
          takeaway:
            "The exact same instrument can require different validation strategies depending on how it is used and integrated.",
        },
        {
          number: "02",
          title: "The Category 5 V-Model Trap",
          points: [
            {
              label: "Common field assumption",
              text: "Many teams automatically trigger a heavyweight full V-Model whenever they hear Category 5 or see custom code.",
            },
            {
              label: "Risk-based evaluation",
              text: "If custom code is simple and carries no critical impact on product quality, patient safety, or data integrity, excessive validation wastes time and resources (over-validation).",
            },
          ],
          takeawayLabel: "Key Point",
          takeaway:
            "Testing and documentation must remain proportional to actual risk (risk-based), rather than copying template diagrams blindly.",
        },
      ],
    },
    visuals: {
      eyebrow: "CONCEPT & RISK VISUALIZATION",
      title: "Validation Scope & Risk Proportionality Diagrams",
      items: [
        {
          id: "same-tool",
          code: "5A",
          title: "Same Tool, Different Scope Comparison",
          description:
            "Compares a standalone analytical balance (IQ-OQ-PQ path under USP <1058>) against a LIMS-integrated balance (Category 4 CSV path with access levels and audit trail controls).",
        },
        {
          id: "risk-proportionality",
          code: "5B",
          title: "Risk Proportionality Scheme (GAMP Categories 1, 3, 4, 5)",
          description:
            "Illustrates how testing depth scales with intended-use risk, anchored by Critical Thinking First to avoid over-validation.",
        },
      ],
    },
    nextNav: {
      eyebrow: "CASE STUDY NAVIGATION",
      ctaLabel: "Return to Portfolio Home or Continue to Another Project",
      prevStudyButton: "Previous Case Study",
      backAllProjects: "Back to All Projects",
    },
  },
};
