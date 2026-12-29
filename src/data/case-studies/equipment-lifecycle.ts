import type { Language } from "@/context/LanguageContext";

export interface LifecycleStage {
  number: string;
  shortCode: string;
  title: string;
  description: string;
}

export interface EquipmentLifecycleCopy {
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
    approachLabel: string;
    approachValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  lifecycle: {
    eyebrow: string;
    title: string;
    description: string;
    stages: LifecycleStage[];
  };
  fieldCase: {
    eyebrow: string;
    badge: string;
    title: string;
    contextLabel: string;
    contextValue: string;
    challengeLabel: string;
    challengeIntro: string;
    findings: { label: string; text: string }[];
    resolutionLabel: string;
    resolutionText: string;
    takeawayLabel: string;
    takeawayIntro: string;
    takeaways: string[];
  };
  scope: {
    eyebrow: string;
    title: string;
    leftTitle: string;
    leftItems: { label: string; text: string }[];
    rightTitle: string;
    rightItems: { label: string; text: string }[];
  };
  visuals: {
    eyebrow: string;
    title: string;
    items: {
      id: "vmodel" | "impact-curve";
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

export const EQUIPMENT_LIFECYCLE_STUDY: Record<
  Language,
  EquipmentLifecycleCopy
> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker: "Studi Kasus Validasi • Equipment Qualification & Lifecycle Management",
    title: "Siklus Kualifikasi Peralatan: Dari URS, FAT/SAT hingga IQ/OQ/PQ",
    subtitle:
      "Pengelolaan kualifikasi menyeluruh pada peralatan produksi dan laboratorium, dengan fokus memastikan kebutuhan pengguna (URS) diterjemahkan secara tepat sebelum mesin tiba di fasilitas hingga siap beroperasi reguler.",
    metadata: {
      equipmentLabel: "Cakupan Peralatan",
      equipmentValue:
        "Hampir seluruh lini produksi farmasi (termasuk Tube Filling, Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine) & Instrumen Laboratorium (Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, Microbial Air Sampler)",
      roleLabel: "Peran",
      roleValue:
        "Penyusunan Protokol & Kajian Risiko • Verifikasi FAT/SAT & IQ/OQ/PQ • Pembacaan P&ID/Wiring • Investigasi Deviasi & Koordinasi Vendor",
      approachLabel: "Fokus Pendekatan",
      approachValue:
        "Risk-Based Qualification • URS Alignment • Hardware & Firmware Review • Evaluasi Kebutuhan CSV",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Kualifikasi peralatan menuntut jauh lebih dari pengisian checklist dokumen demi audit. Pengalaman lapangan menunjukkan bahwa banyak kendala besar di tahap OQ sebenarnya berakar dari spesifikasi awal (URS) dan kajian FAT yang kurang tajam. Halaman ini merangkum pendekatan saya dalam mengawal siklus hidup kualifikasi sejak analisis kebutuhan hingga mesin stabil digunakan oleh tim produksi.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Pengawalan menyeluruh dari URS, FAT/SAT hingga IQ/OQ/PQ pada beragam peralatan produksi dan instrumen laboratorium.",
        "Penyelesaian lintas fungsi atas temuan fisik, firmware kontrol, dan parameter kecepatan pada mesin Tube Filling hingga memenuhi kriteria kualifikasi.",
        "Penerapan kajian awal kebutuhan CSV serta pembacaan P&ID/wiring diagram guna menekan risiko keterlambatan di fase OQ.",
      ],
    },
    lifecycle: {
      eyebrow: "ALUR SIKLUS HIDUP KUALIFIKASI",
      title: "Lima Tahap Keputusan Praktis Kualifikasi",
      description:
        "Setiap tahapan memiliki tujuan verifikasi yang konkret agar risiko teknis tersaring sejak awal sebelum menyentuh fase operasional.",
      stages: [
        {
          number: "01",
          shortCode: "URS",
          title: "Analisis Kebutuhan & URS (User Requirement Specification)",
          description:
            "Menetapkan spesifikasi proses, fitur keselamatan, serta batasan sistem (mekanis maupun perangkat lunak) sesuai pemakaian aktual user, tanpa bergantung pada standard spec bawaan vendor.",
        },
        {
          number: "02",
          shortCode: "FAT",
          title: "FAT (Factory Acceptance Test)",
          description:
            "Mengevaluasi kesesuaian desain, fungsi dasar, dan performa mesin langsung di lokasi vendor sebelum pengiriman guna menangkap celah teknis sejak dini.",
        },
        {
          number: "03",
          shortCode: "SAT & IQ",
          title: "SAT (Site Acceptance Test) & IQ (Installation Qualification)",
          description:
            "Memverifikasi kondisi pasca-pengiriman, kesiapan utilitas, kecocokan pemasangan fisik terhadap P&ID dan wiring diagram, kalibrasi alat ukur, serta kelengkapan dokumen teknis.",
        },
        {
          number: "04",
          shortCode: "OQ",
          title: "OQ (Operational Qualification)",
          description:
            "Menguji rentang operasional kritis, kecepatan, sistem kontrol, alarm, dan interlock untuk membuktikan mesin berfungsi konsisten sebelum menyentuh produk komersial.",
        },
        {
          number: "05",
          shortCode: "PQ",
          title: "PQ (Performance Qualification) & Handover",
          description:
            "Membuktikan keandalan proses pada kondisi produksi aktual secara berulang hingga peralatan resmi diserahterimakan untuk pemakaian reguler.",
        },
      ],
    },
    fieldCase: {
      eyebrow: "SOROTAN KASUS NYATA",
      badge: "PEMBELAJARAN LAPANGAN",
      title: "Mengapa Kajian URS & FAT Menentukan Keberhasilan OQ",
      contextLabel: "Konteks Peralatan",
      contextValue:
        "Mesin Tube Filling (sediaan semisolid/cair, tanpa menyebut nama produk)",
      challengeLabel: "Tantangan & Temuan di Lapangan",
      challengeIntro:
        "Saat menangani kualifikasi IQ-OQ-PQ pada sebuah mesin tube filling, sejumlah penyesuaian teknis justru muncul setelah tahap SAT dan ketika proses sudah masuk ke OQ. Kendala yang ditemui meliputi:",
      findings: [
        {
          label: "Penambahan pintu pengaman fisik",
          text: "Diperlukan modifikasi pengaman tambahan untuk menyesuaikan aspek keselamatan operasional di area kerja.",
        },
        {
          label: "Error pada firmware kontrol",
          text: "Muncul kendala logika kontrol saat pengujian operasional, sehingga vendor harus melakukan penulisan kode tambahan (re-coding).",
        },
        {
          label: "Penyesuaian & justifikasi ulang parameter kecepatan",
          text: "Parameter kecepatan perlu dievaluasi dan dijustifikasi ulang agar mesin mampu berjalan stabil sesuai kebutuhan proses aktual.",
        },
      ],
      resolutionLabel: "Penyelesaian & Dampak",
      resolutionText:
        "Melalui koordinasi intensif bersama tim Engineering, vendor, QA, dan Produksi, seluruh modifikasi fisik serta pembaruan firmware didokumentasikan dan diuji ulang hingga mesin akhirnya berjalan normal dan memenuhi kriteria kualifikasi. Namun, karena perubahan dilakukan di fase hilir (OQ), proses penyelesaian membutuhkan waktu dan upaya jauh lebih lama dibanding jika teridentifikasi lebih awal.",
      takeawayLabel: "Pelajaran Kunci (Key Takeaway)",
      takeawayIntro:
        "Kasus ini mempertegas bahwa proses kualifikasi tidak boleh hanya bergantung pada hasil atau spesifikasi bawaan vendor. Seorang praktisi validasi perlu secara aktif:",
      takeaways: [
        "Menganalisis bagaimana sistem mesin akan bekerja secara menyeluruh (mekanis, utilitas, dan kontrol digital).",
        "Memastikan URS dirancang tajam sesuai kebutuhan aktual user sejak awal agar FAT benar-benar menjadi filter efektif.",
        "Mengkaji sejak dini apakah sistem kontrol atau firmware peralatan memerlukan pendekatan Computerized System Validation (CSV) sehingga potensi error atau bug perangkat lunak tidak baru muncul di tahap OQ.",
      ],
    },
    scope: {
      eyebrow: "CAKUPAN TEKNIS & PENDEKATAN KERJA",
      title: "Peralatan yang Ditangani & Kontribusi Teknis Utama",
      leftTitle: "Kategori Peralatan yang Ditangani",
      leftItems: [
        {
          label: "Peralatan Produksi",
          text: "Beragam mesin pengolahan dan pengemasan primer maupun sekunder: Tube Filling, Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine, serta peralatan penunjang produksi lainnya.",
        },
        {
          label: "Instrumen Laboratorium",
          text: "Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, serta Microbial Air Sampler.",
        },
      ],
      rightTitle: "Kontribusi Teknis Utama",
      rightItems: [
        {
          label: "Verifikasi Dokumen Teknis",
          text: "Pembacaan dasar P&ID dan wiring diagram untuk memastikan instalasi lapangan sesuai desain.",
        },
        {
          label: "Penanganan Deviasi & Change Coordination",
          text: "Dokumentasi deviasi pasca-perbaikan, evaluasi dampak terhadap status kualifikasi, dan pengujian ulang (re-test) bersama Engineering serta vendor.",
        },
        {
          label: "Kajian Awal CSV",
          text: "Identifikasi risiko sistem berbasis firmware, PLC, atau software guna menentukan ruang lingkup pengujian yang tepat sejak fase perencanaan.",
        },
      ],
    },
    visuals: {
      eyebrow: "VISUALISASI SIKLUS & RISIKO",
      title: "Alur Kualifikasi & Dampak Perubahan Lintas Fase",
      items: [
        {
          id: "vmodel",
          code: "5A",
          title: "Diagram Alur Kualifikasi & Risiko Rework di Tahap OQ",
          description:
            "Menghubungkan tahapan URS, FAT/SAT, IQ, OQ, PQ hingga Regular Use, disertai penanda risiko biaya dan waktu tinggi ketika temuan di OQ memaksa modifikasi fisik atau re-coding firmware.",
        },
        {
          id: "impact-curve",
          code: "5B",
          title: "Kurva Perbandingan Dampak Perubahan",
          description:
            "Menunjukkan perbedaan waktu dan biaya penanganan saat kekurangan spesifikasi ditangkap lebih awal di URS/FAT dibanding ketika perbaikan baru dilakukan pada fase OQ.",
        },
      ],
    },
    nextNav: {
      eyebrow: "NAVIGASI STUDI KASUS",
      ctaLabel: "Lanjut ke Studi Kasus Lainnya",
      prevStudyButton: "Studi Kasus Sebelumnya",
      backAllProjects: "Kembali ke Semua Proyek",
    },
  },

  en: {
    backToPortfolio: "Back to Portfolio",
    downloadCv: "Download CV (EN)",
    kicker: "Validation Case Study • Equipment Qualification & Lifecycle Management",
    title: "Equipment Qualification Lifecycle: From URS and FAT/SAT to IQ/OQ/PQ",
    subtitle:
      "End-to-end qualification management across pharmaceutical production and laboratory equipment, ensuring User Requirement Specifications (URS) are translated accurately before delivery through routine operation.",
    metadata: {
      equipmentLabel: "Equipment Scope",
      equipmentValue:
        "Broad pharmaceutical production lines (including Tube Filling, Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine) & Laboratory Instruments (Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, Microbial Air Sampler)",
      roleLabel: "Role",
      roleValue:
        "Protocol & Risk Assessment Authoring • FAT/SAT & IQ/OQ/PQ Verification • P&ID/Wiring Review • Deviation Investigation & Vendor Coordination",
      approachLabel: "Key Focus",
      approachValue:
        "Risk-Based Qualification • URS Alignment • Hardware & Firmware Review • Early CSV Assessment",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "Equipment qualification requires far more than completing audit checklists. Field experience shows that many major setbacks during OQ originate from weak initial specifications (URS) and superficial FAT reviews. This case study outlines my approach to guiding the qualification lifecycle from requirements analysis until equipment operates reliably for production.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "End-to-end qualification oversight from URS and FAT/SAT through IQ/OQ/PQ across production machinery and laboratory instruments.",
        "Cross-functional resolution of physical guarding, control firmware, and operating speed findings on a Tube Filling line through full re-testing.",
        "Early CSV screening and P&ID/wiring verification embedded upfront to reduce downstream schedule risk during OQ.",
      ],
    },
    lifecycle: {
      eyebrow: "QUALIFICATION LIFECYCLE FLOW",
      title: "Five Practical Decision Stages",
      description:
        "Each stage serves a clear verification gate so technical gaps are caught early before operational testing begins.",
      stages: [
        {
          number: "01",
          shortCode: "URS",
          title: "Needs Analysis & URS (User Requirement Specification)",
          description:
            "Define process parameters, safety features, and mechanical/software boundaries based on actual user needs, rather than accepting default vendor specifications.",
        },
        {
          number: "02",
          shortCode: "FAT",
          title: "FAT (Factory Acceptance Test)",
          description:
            "Evaluate design conformity, core functionality, and machine performance directly at the vendor site before shipment to catch technical gaps early.",
        },
        {
          number: "03",
          shortCode: "SAT & IQ",
          title: "SAT (Site Acceptance Test) & IQ (Installation Qualification)",
          description:
            "Verify post-delivery condition, utility readiness, physical installation against P&ID and wiring diagrams, instrument calibration, and technical documentation.",
        },
        {
          number: "04",
          shortCode: "OQ",
          title: "OQ (Operational Qualification)",
          description:
            "Challenge critical operating ranges, machine speeds, control logic, alarms, and interlocks to confirm consistent performance before commercial product contact.",
        },
        {
          number: "05",
          shortCode: "PQ",
          title: "PQ (Performance Qualification) & Handover",
          description:
            "Demonstrate repeatable process reliability under actual production conditions until formal handover for routine manufacturing.",
        },
      ],
    },
    fieldCase: {
      eyebrow: "REAL FIELD CASE HIGHLIGHT",
      badge: "FIELD LESSON",
      title: "Why URS & FAT Reviews Determine OQ Success",
      contextLabel: "Equipment Context",
      contextValue:
        "Tube Filling Machine (semisolid/liquid dosage form, product names omitted)",
      challengeLabel: "Field Findings & Challenges",
      challengeIntro:
        "While executing IQ-OQ-PQ on a tube filling machine, several technical adjustments surfaced only after SAT and once execution had already entered OQ. Key findings included:",
      findings: [
        {
          label: "Additional physical safety guarding",
          text: "Required fabricating and installing an extra safety door to meet operational safety requirements on the shop floor.",
        },
        {
          label: "Control firmware errors",
          text: "Control logic errors emerged during operational testing, requiring the vendor to perform additional firmware re-coding.",
        },
        {
          label: "Speed parameter re-adjustment & justification",
          text: "Operating speed ranges needed recalibration and technical justification so the machine could run stably for actual process requirements.",
        },
      ],
      resolutionLabel: "Resolution & Impact",
      resolutionText:
        "Through close coordination with Engineering, the vendor, QA, and Production, every physical modification and firmware update was documented and re-tested until the machine operated normally and met qualification criteria. However, addressing these changes downstream during OQ required significantly more time and effort than identifying them earlier.",
      takeawayLabel: "Key Takeaway",
      takeawayIntro:
        "This experience reinforces that qualification cannot rely passively on vendor defaults or factory reports. A validation engineer must actively:",
      takeaways: [
        "Analyze how the entire machine system operates across mechanical, utility, and digital control layers.",
        "Ensure URS is sharply aligned with real user workflows from day one so FAT functions as an effective technical filter.",
        "Assess early whether equipment control systems or firmware require Computerized System Validation (CSV), preventing software bugs from surfacing late during OQ.",
      ],
    },
    scope: {
      eyebrow: "TECHNICAL SCOPE & WORK APPROACH",
      title: "Equipment Covered & Core Technical Contributions",
      leftTitle: "Equipment Categories Handled",
      leftItems: [
        {
          label: "Production Equipment",
          text: "Primary and secondary processing/packaging machinery: Tube Filling, Capsule Filling, Tablet Press, Blister Packaging, Stripping Machine, and supporting production assets.",
        },
        {
          label: "Laboratory Instruments",
          text: "Climatic Chamber, Incubator, Particle Counter, Dissolution Tester, and Microbial Air Sampler.",
        },
      ],
      rightTitle: "Core Technical Contributions",
      rightItems: [
        {
          label: "Technical Drawing Verification",
          text: "Basic reading of P&ID and wiring diagrams to confirm field installations match approved designs.",
        },
        {
          label: "Deviation & Change Coordination",
          text: "Post-repair deviation documentation, qualification impact assessment, and re-testing coordination with Engineering and vendors.",
        },
        {
          label: "Early CSV Risk Assessment",
          text: "Identifying firmware, PLC, and software risks early to define appropriate validation scope during planning.",
        },
      ],
    },
    visuals: {
      eyebrow: "LIFECYCLE & RISK VISUALIZATION",
      title: "Qualification Flow & Cross-Phase Change Impact",
      items: [
        {
          id: "vmodel",
          code: "5A",
          title: "Qualification Timeline & OQ Rework Risk Loop",
          description:
            "Maps URS, FAT/SAT, IQ, OQ, PQ through Regular Use, highlighting the high-cost, high-delay rework loop triggered when physical or firmware gaps are caught only at OQ.",
        },
        {
          id: "impact-curve",
          code: "5B",
          title: "Cost & Effort Impact of Late Change Discovery",
          description:
            "Illustrates how resolving specification gaps during URS/FAT is substantially faster and lower-risk than executing physical modifications and firmware re-coding at OQ.",
        },
      ],
    },
    nextNav: {
      eyebrow: "CASE STUDY NAVIGATION",
      ctaLabel: "Continue to Another Case Study",
      prevStudyButton: "Previous Case Study",
      backAllProjects: "Back to All Projects",
    },
  },
};
