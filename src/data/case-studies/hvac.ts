import type { Language } from "@/context/LanguageContext";

export interface HvacParameterCard {
  number: string;
  title: string;
  details: { label: string; text: string }[];
  formulaNote?: string;
}

export interface ParticleLimitRow {
  grade: string;
  isoAtRest: string;
  isoInOp: string;
  atRest05: string;
  atRest50: string;
  inOp05: string;
  inOp50: string;
}

export interface MicrobialLimitRow {
  grade: string;
  airSample: string;
  settlePlate: string;
  contactPlate: string;
  glovePrint: string;
}

export interface HvacCaseStudyCopy {
  backToPortfolio: string;
  downloadCv: string;
  kicker: string;
  title: string;
  subtitle: string;
  metadata: {
    scopeLabel: string;
    scopeValue: string;
    roleLabel: string;
    roleValue: string;
    standardsLabel: string;
    standardsValue: string;
  };
  executiveSummaryLabel: string;
  executiveSummary: string;
  keyOutcomes: {
    label: string;
    items: string[];
  };
  parameters: {
    eyebrow: string;
    title: string;
    items: HvacParameterCard[];
    supportingTitle: string;
    supportingBadge: string;
    achTitle: string;
    achDescription: string;
    achFormula: string;
    achVariables: string;
    recoveryTitle: string;
    recoveryDescription: string;
  };
  matrix: {
    eyebrow: string;
    title: string;
    tableATitle: string;
    tableAHeaders: {
      grade: string;
      isoAtRest: string;
      isoInOp: string;
      atRest05: string;
      atRest50: string;
      inOp05: string;
      inOp50: string;
    };
    tableARows: ParticleLimitRow[];
    tableANote: string;
    tableBTitle: string;
    tableBHeaders: {
      grade: string;
      airSample: string;
      settlePlate: string;
      contactPlate: string;
      glovePrint: string;
    };
    tableBRows: MicrobialLimitRow[];
    tableBNote: string;
  };
  diagrams: {
    eyebrow: string;
    title: string;
    items: {
      id: "cascade" | "hepa" | "grid-smoke";
      code: string;
      title: string;
      description: string;
    }[];
  };
  impact: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
  };
  nextNav: {
    eyebrow: string;
    ctaLabel: string;
    prevStudyButton: string;
    backAllProjects: string;
  };
}

export const HVAC_CASE_STUDY: Record<Language, HvacCaseStudyCopy> = {
  id: {
    backToPortfolio: "Kembali ke Portofolio",
    downloadCv: "Unduh CV (ID)",
    kicker: "Studi Kasus Validasi • HVAC & Cleanroom Qualification",
    title: "Kualifikasi Sistem Tata Udara (HVAC) & Cleanroom",
    subtitle:
      "Pengujian kualifikasi kinerja ruang bersih lintas kelas kebersihan (Steril & Non-Steril) berdasarkan standar CPOB 2024, ISO 14644-1:2015, dan ISO 14644-3:2019.",
    metadata: {
      scopeLabel: "Cakupan Area",
      scopeValue:
        "Ruang Bersih Kelas Steril (A, B, C, D) & Non-Steril (E, F)",
      roleLabel: "Peran",
      roleValue:
        "Penyusunan Protokol Kualifikasi • Eksekusi Pengujian Lapangan • Evaluasi Data & Kalkulasi • Laporan Kualifikasi",
      standardsLabel: "Referensi Standar",
      standardsValue: "CPOB 2024 • ISO 14644-1:2015 • ISO 14644-3:2019",
    },
    executiveSummaryLabel: "Ringkasan Eksekutif",
    executiveSummary:
      "Sistem tata udara (HVAC) berperan vital dalam mencegah kontaminasi silang, mengendalikan partikel non-viabel dan viabel, serta menjaga kenyamanan dan stabilitas produk. Halaman ini merangkum parameter kritis yang diuji saat kualifikasi HVAC, metode perhitungan, serta kriteria keberterimaan untuk area steril maupun non-steril.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Dampak Utama (Key Outcomes)",
      items: [
        "Kualifikasi lintas kelas kebersihan (Steril A-D dan Non-Steril E-F) selaras dengan CPOB 2024, ISO 14644-1:2015, dan ISO 14644-3:2019.",
        "Standarisasi kalkulasi ACH, jumlah titik partikel (NL), serta verifikasi Recovery Time < 15-20 menit memperkuat konsistensi evaluasi data.",
        "Verifikasi integritas filter HEPA (<= 0,01%), kaskade tekanan (Cascade, Bubble, Sink), dan Smoke Study memitigasi risiko kontaminasi silang.",
      ],
    },
    parameters: {
      eyebrow: "PARAMETER KRITIS PENGUJIAN",
      title: "Cakupan Pengujian Lapangan HVAC & Ruang Bersih",
      items: [
        {
          number: "01",
          title: "Suhu & Kelembapan Relatif (Temperature & RH Mapping)",
          details: [
            {
              label: "Tujuan",
              text: "Memastikan stabilitas termal dan kelembapan ruangan sesuai spesifikasi produk atau material serta kenyamanan operator.",
            },
            {
              label: "Metode",
              text: "Pemetaan ruang menggunakan data logger terkalibrasi pada titik-titik kritis.",
            },
            {
              label: "Acuan Umum",
              text: "Suhu area produksi umumnya dikendalikan pada kisaran 20-25 °C (atau sesuai profil produk), dengan RH umumnya <= 55-65% tergantung kelas dan sifat higroskopis bahan.",
            },
          ],
        },
        {
          number: "02",
          title: "Jumlah Partikel Non-Viabel (Particle Count, ISO 14644-1:2015)",
          details: [
            {
              label: "Tujuan",
              text: "Memverifikasi tingkat kebersihan udara berdasarkan konsentrasi partikel ukuran >= 0,5 um dan >= 5,0 um pada kondisi At Rest (non-operasional) dan In Operation (operasional).",
            },
            {
              label: "Jumlah Titik Ukur (NL)",
              text: "Mengacu pada Tabel A.1 ISO 14644-1:2015 sesuai luas area (m2). Untuk luas > 1.000 m2 digunakan rumus NL = 27 x (A / 1000) dibulatkan ke atas (pada pendekatan praktis/lama sering digunakan akar kuadrat dari A).",
            },
            {
              label: "Volume Sampel",
              text: "Volume udara minimum per titik disesuaikan dengan ukuran partikel terbesar yang dievaluasi berdasarkan ISO 14644-1.",
            },
          ],
        },
        {
          number: "03",
          title: "Kontaminasi Mikroba (Viable Air & Surface Monitoring)",
          details: [
            {
              label: "Tujuan",
              text: "Mengevaluasi jumlah koloni mikroorganisme hidup (CFU) di udara dan permukaan area bersih.",
            },
            {
              label: "Metode",
              text: "Active Air Sampling (Microbial Air Sampler, CFU/m3), Settle Plate (cawan papar 4 jam, CFU/4 jam), Contact Plate (permukaan diameter 55 mm), dan Glove Print (5 jari).",
            },
          ],
        },
        {
          number: "04",
          title: "Perbedaan Tekanan Antar Ruang (Differential Pressure / DP)",
          details: [
            {
              label: "Tujuan",
              text: "Menjaga arah aliran udara dan mencegah kontaminasi silang antar ruangan berbeda kelas atau koridor.",
            },
            {
              label: "Skema Kaskade",
              text: "Cascade (tekanan menurun bertingkat), Bubble (ruang lebih positif dari sekitar untuk proteksi produk steril), dan Sink (ruang lebih negatif dari sekitar untuk menahan debu atau bahan berbahaya).",
            },
            {
              label: "Kriteria Umum",
              text: "Perbedaan tekanan antar kelas kebersihan yang berbeda umumnya minimal 10-15 Pa dengan arah aliran udara dari tekanan tinggi ke rendah.",
            },
          ],
        },
        {
          number: "05",
          title: "Visualisasi Pola Aliran Udara (Airflow Visualization / Smoke Study)",
          details: [
            {
              label: "Tujuan",
              text: "Membuktikan secara visual bahwa aliran udara bergerak sesuai desain (laminar/unidirectional di Kelas A atau turbulen terkendali di kelas lainnya) tanpa dead zone, turbulensi berlebih, atau backflow di pintu dan pass box.",
            },
            {
              label: "Metode",
              text: "Penggunaan smoke generator atau kabut water-for-injection / glycol yang didokumentasikan melalui rekaman video untuk evaluasi kualitatif.",
            },
          ],
        },
        {
          number: "06",
          title: "Integritas Filter HEPA (HEPA Filter Integrity Test, ISO 14644-3:2019)",
          details: [
            {
              label: "Tujuan",
              text: "Memastikan tidak ada kebocoran pada media filter HEPA, seal/gasket, maupun rangka pemasangan (housing) sebelum ruangan digunakan.",
            },
            {
              label: "Metode",
              text: "Pengujian aerosol challenge (misalnya PAO/DOP) di sisi upstream dan pemindaian (scanning) menggunakan aerosol photometer di sisi downstream.",
            },
            {
              label: "Kriteria Keberterimaan",
              text: "Kebocoran (penetration) umumnya tidak boleh melebihi 0,01% dari konsentrasi upstream.",
            },
          ],
        },
      ],
      supportingTitle: "Parameter Pendukung Kinerja Aliran Udara & Pemulihan",
      supportingBadge: "PERHITUNGAN & VERIFIKASI",
      achTitle: "Airflow Velocity, Volume & Air Change per Hour (ACH)",
      achDescription:
        "Diukur menggunakan balometer atau anemometer terkalibrasi pada setiap diffuser suplai udara untuk memastikan kecukupan pertukaran udara ruangan.",
      achFormula: "ACH = (A x B x C) / D",
      achVariables:
        "A = debit udara (CFM) | B = 0,02832 (faktor konversi CFM ke m3/menit) | C = 60 menit/jam | D = volume ruangan (m3)",
      recoveryTitle: "Recovery Time Test",
      recoveryDescription:
        "Membuktikan kemampuan sistem HVAC memulihkan kebersihan ruangan setelah tantangan partikel 10x lipat dari batas kelas hingga kembali memenuhi spesifikasi dalam waktu < 15-20 menit.",
    },
    matrix: {
      eyebrow: "MATRIKS KRITERIA KEBERSIHAN",
      title: "Kriteria Steril vs. Non-Steril (CPOB 2024 & ISO 14644-1:2015)",
      tableATitle: "Tabel A: Batas Maksimum Partikel Non-Viabel (partikel/m3)",
      tableAHeaders: {
        grade: "Kelas",
        isoAtRest: "ISO At Rest",
        isoInOp: "ISO In Operation",
        atRest05: "At Rest (>= 0,5 um)",
        atRest50: "At Rest (>= 5,0 um)",
        inOp05: "In Operation (>= 0,5 um)",
        inOp50: "In Operation (>= 5,0 um)",
      },
      tableARows: [
        {
          grade: "Kelas A (Steril)",
          isoAtRest: "ISO 5",
          isoInOp: "ISO 5",
          atRest05: "3.520",
          atRest50: "20*",
          inOp05: "3.520",
          inOp50: "20*",
        },
        {
          grade: "Kelas B (Steril)",
          isoAtRest: "ISO 5",
          isoInOp: "ISO 7",
          atRest05: "3.520",
          atRest50: "29*",
          inOp05: "352.000",
          inOp50: "2.930",
        },
        {
          grade: "Kelas C (Steril)",
          isoAtRest: "ISO 7",
          isoInOp: "ISO 8",
          atRest05: "352.000",
          atRest50: "2.930",
          inOp05: "3.520.000",
          inOp50: "29.300",
        },
        {
          grade: "Kelas D (Steril)",
          isoAtRest: "ISO 8",
          isoInOp: "Tidak ditetapkan",
          atRest05: "3.520.000",
          atRest50: "29.300",
          inOp05: "Tidak ditetapkan",
          inOp50: "Tidak ditetapkan",
        },
        {
          grade: "Kelas E (Non-Steril)",
          isoAtRest: "-",
          isoInOp: "-",
          atRest05: "3.520.000",
          atRest50: "29.000",
          inOp05: "Tidak ditetapkan",
          inOp50: "Tidak ditetapkan",
        },
        {
          grade: "Kelas F (Non-Steril)",
          isoAtRest: "-",
          isoInOp: "-",
          atRest05: "Tidak ditetapkan",
          atRest50: "Tidak ditetapkan",
          inOp05: "Tidak ditetapkan",
          inOp50: "Tidak ditetapkan",
        },
      ],
      tableANote:
        "*Catatan tabel: Sesuai CPOB 2024 & Annex 1, batas partikel >= 5,0 um untuk Kelas A dan B (at rest) tetap dipantau sebagai indikator kualitas lingkungan meski pada ISO 14644-1:2015 tidak lagi menjadi kriteria klasifikasi utama untuk ISO 5.",
      tableBTitle:
        "Tabel B: Batas Kontaminasi Mikroba (Rekomendasi Operasional Steril)",
      tableBHeaders: {
        grade: "Kelas",
        airSample: "Air Sample (CFU/m3)",
        settlePlate: "Settle Plate O 90 mm (CFU/4 jam)",
        contactPlate: "Contact Plate O 55 mm (CFU/plate)",
        glovePrint: "Glove Print 5 jari (CFU/sarung tangan)",
      },
      tableBRows: [
        {
          grade: "Kelas A",
          airSample: "< 1 (tidak ada pertumbuhan)",
          settlePlate: "< 1",
          contactPlate: "< 1",
          glovePrint: "< 1",
        },
        {
          grade: "Kelas B",
          airSample: "10",
          settlePlate: "5",
          contactPlate: "5",
          glovePrint: "5",
        },
        {
          grade: "Kelas C",
          airSample: "100",
          settlePlate: "50",
          contactPlate: "25",
          glovePrint: "-",
        },
        {
          grade: "Kelas D",
          airSample: "200",
          settlePlate: "100",
          contactPlate: "50",
          glovePrint: "-",
        },
      ],
      tableBNote:
        "Catatan: Untuk Kelas E (Non-Steril), batas mikroba ditetapkan secara internal oleh masing-masing fasilitas berdasarkan risiko produk dan pedoman CPOB.",
    },
    diagrams: {
      eyebrow: "VISUALISASI & DIAGRAM TEKNIS",
      title: "Skema Kualifikasi Ruang Bersih & Filter HEPA",
      items: [
        {
          id: "cascade",
          code: "4A",
          title: "Skema Kaskade Tekanan (Cascade, Bubble & Sink)",
          description:
            "Perbandingan konfigurasi tekanan antar ruang (Pa) beserta arah aliran udara dari area bertekanan lebih tinggi menuju area lebih rendah untuk proteksi produk maupun penahanan kontaminan.",
        },
        {
          id: "hepa",
          code: "4B",
          title: "Alur Pengujian HEPA Filter Integrity (ISO 14644-3:2019)",
          description:
            "Skema injeksi aerosol challenge (PAO/DOP) di sisi upstream ducting, verifikasi konsentrasi referensi 100%, serta pemindaian media filter dan seal/housing di sisi downstream (batas kebocoran <= 0,01%).",
        },
        {
          id: "grid-smoke",
          code: "4C",
          title: "Grid Titik Ukur Partikel & Pola Aliran Udara (Smoke Study)",
          description:
            "Ilustrasi pembagian grid titik sampling partikel non-viabel (NL) pada denah ruang bersih serta perbedaan pola aliran udara unidirectional/laminar (Kelas A) dan turbulen terkendali (Kelas B-E).",
        },
      ],
    },
    impact: {
      eyebrow: "HASIL & DAMPAK",
      title: "Nilai Tambah & Standar Mutu",
      items: [
        {
          title: "Kepatuhan Lintas Kelas",
          description:
            "Dokumentasi kualifikasi yang selaras dengan acuan terbaru (CPOB 2024, ISO 14644-1:2015 & ISO 14644-3:2019) untuk area steril maupun non-steril.",
        },
        {
          title: "Akurasi Data & Perhitungan",
          description:
            "Standarisasi perhitungan ACH, penentuan titik ukur partikel, serta verifikasi recovery time mengurangi potensi deviasi saat inspeksi.",
        },
        {
          title: "Mitigasi Risiko Kontaminasi",
          description:
            "Verifikasi integritas HEPA, kaskade tekanan, dan visualisasi asap memastikan lingkungan produksi aman sebelum digunakan.",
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
    kicker: "Validation Case Study • HVAC & Cleanroom Qualification",
    title: "HVAC System & Cleanroom Qualification",
    subtitle:
      "Cleanroom performance qualification across sterile and non-sterile grades in accordance with CPOB 2024, ISO 14644-1:2015, and ISO 14644-3:2019.",
    metadata: {
      scopeLabel: "Facility Scope",
      scopeValue: "Sterile Cleanrooms (Grades A, B, C, D) & Non-Sterile (E, F)",
      roleLabel: "Role",
      roleValue:
        "Qualification Protocol Authoring • Field Test Execution • Data Evaluation & Calculations • Qualification Reporting",
      standardsLabel: "Reference Standards",
      standardsValue: "CPOB 2024 • ISO 14644-1:2015 • ISO 14644-3:2019",
    },
    executiveSummaryLabel: "Executive Summary",
    executiveSummary:
      "HVAC systems play a vital role in preventing cross-contamination, controlling non-viable and viable particulates, and maintaining product stability and operator comfort. This page summarizes the critical parameters tested during HVAC qualification, calculation methods, and acceptance criteria for sterile and non-sterile areas.",
    keyOutcomes: {
      // TODO: isi metrik aman jika diperlukan
      label: "Key Outcomes",
      items: [
        "Cross-grade cleanroom qualification (Sterile A-D and Non-Sterile E-F) aligned with CPOB 2024, ISO 14644-1:2015, and ISO 14644-3:2019.",
        "Standardized ACH calculations, sampling point determination (NL), and Recovery Time verification (< 15-20 min) strengthen data consistency.",
        "HEPA filter integrity testing (<= 0.01%), pressure cascades (Cascade, Bubble, Sink), and Smoke Studies mitigate cross-contamination risk.",
      ],
    },
    parameters: {
      eyebrow: "CRITICAL QUALIFICATION PARAMETERS",
      title: "Field Testing Scope for HVAC & Cleanrooms",
      items: [
        {
          number: "01",
          title: "Temperature & Relative Humidity Mapping (Temp & RH)",
          details: [
            {
              label: "Objective",
              text: "Verify thermal and humidity stability against product or material specifications and operator comfort requirements.",
            },
            {
              label: "Method",
              text: "Room mapping using calibrated data loggers positioned across critical locations.",
            },
            {
              label: "Typical Reference",
              text: "Production areas are typically controlled at 20-25 °C (or per product profile), with RH generally <= 55-65% depending on room grade and material hygroscopicity.",
            },
          ],
        },
        {
          number: "02",
          title: "Non-Viable Particle Count (ISO 14644-1:2015)",
          details: [
            {
              label: "Objective",
              text: "Verify air cleanliness classification based on >= 0.5 um and >= 5.0 um particle concentrations under At Rest and In Operation states.",
            },
            {
              label: "Sampling Locations (NL)",
              text: "Minimum locations follow Table A.1 of ISO 14644-1:2015 by floor area (m2). For areas > 1,000 m2, NL = 27 x (A / 1000) rounded up (legacy practical methods often used sqrt(A)).",
            },
            {
              label: "Sample Volume",
              text: "Minimum air volume per location is calculated based on the largest considered particle size under ISO 14644-1.",
            },
          ],
        },
        {
          number: "03",
          title: "Microbial Contamination (Viable Air & Surface Monitoring)",
          details: [
            {
              label: "Objective",
              text: "Evaluate viable microorganism colony-forming units (CFU) in cleanroom air and on critical surfaces.",
            },
            {
              label: "Method",
              text: "Active Air Sampling (Microbial Air Sampler, CFU/m3), Settle Plates (4-hour exposure, CFU/4 h), Contact Plates (55 mm diameter), and 5-finger Glove Prints.",
            },
          ],
        },
        {
          number: "04",
          title: "Differential Pressure Across Rooms (DP)",
          details: [
            {
              label: "Objective",
              text: "Maintain directional airflow and prevent cross-contamination between adjacent cleanliness grades or corridors.",
            },
            {
              label: "Cascade Schemes",
              text: "Cascade (stepped decreasing pressure), Bubble (positive room relative to surroundings to protect sterile product), and Sink (negative room relative to surroundings to contain dust or potent materials).",
            },
            {
              label: "Typical Criteria",
              text: "Pressure differential between different cleanliness grades is typically at least 10-15 Pa, with airflow directed from higher to lower pressure.",
            },
          ],
        },
        {
          number: "05",
          title: "Airflow Visualization (Smoke Study)",
          details: [
            {
              label: "Objective",
              text: "Visually confirm airflow behaves as designed (unidirectional/laminar in Grade A or controlled turbulent flow in other grades) without dead zones, excessive turbulence, or backflow at doors and pass boxes.",
            },
            {
              label: "Method",
              text: "Smoke generator or water-for-injection / glycol mist documented via video recording for qualitative evaluation.",
            },
          ],
        },
        {
          number: "06",
          title: "HEPA Filter Integrity Test (ISO 14644-3:2019)",
          details: [
            {
              label: "Objective",
              text: "Confirm zero leaks across HEPA filter media, seals/gaskets, and mounting frames (housing) before room release.",
            },
            {
              label: "Method",
              text: "Upstream aerosol challenge (such as PAO/DOP) paired with downstream scanning using a calibrated aerosol photometer.",
            },
            {
              label: "Acceptance Criteria",
              text: "Measured penetration must generally not exceed 0.01% of upstream aerosol concentration.",
            },
          ],
        },
      ],
      supportingTitle: "Supporting Airflow Performance & Recovery Verification",
      supportingBadge: "CALCULATIONS & RECOVERY",
      achTitle: "Airflow Velocity, Volume & Air Change per Hour (ACH)",
      achDescription:
        "Measured using a calibrated balometer or anemometer at each supply diffuser to verify adequate cleanroom air exchange rates.",
      achFormula: "ACH = (A x B x C) / D",
      achVariables:
        "A = airflow rate (CFM) | B = 0.02832 (CFM to m3/min conversion factor) | C = 60 min/hour | D = room volume (m3)",
      recoveryTitle: "Recovery Time Test",
      recoveryDescription:
        "Demonstrates that the HVAC system restores cleanroom particle levels after a 10x particle challenge back within grade limits in < 15-20 minutes.",
    },
    matrix: {
      eyebrow: "CLEANLINESS ACCEPTANCE MATRIX",
      title: "Sterile vs. Non-Sterile Criteria (CPOB 2024 & ISO 14644-1:2015)",
      tableATitle: "Table A: Maximum Non-Viable Particle Limits (particles/m3)",
      tableAHeaders: {
        grade: "Grade",
        isoAtRest: "ISO At Rest",
        isoInOp: "ISO In Operation",
        atRest05: "At Rest (>= 0.5 um)",
        atRest50: "At Rest (>= 5.0 um)",
        inOp05: "In Operation (>= 0.5 um)",
        inOp50: "In Operation (>= 5.0 um)",
      },
      tableARows: [
        {
          grade: "Grade A (Sterile)",
          isoAtRest: "ISO 5",
          isoInOp: "ISO 5",
          atRest05: "3,520",
          atRest50: "20*",
          inOp05: "3,520",
          inOp50: "20*",
        },
        {
          grade: "Grade B (Sterile)",
          isoAtRest: "ISO 5",
          isoInOp: "ISO 7",
          atRest05: "3,520",
          atRest50: "29*",
          inOp05: "352,000",
          inOp50: "2,930",
        },
        {
          grade: "Grade C (Sterile)",
          isoAtRest: "ISO 7",
          isoInOp: "ISO 8",
          atRest05: "352,000",
          atRest50: "2,930",
          inOp05: "3,520,000",
          inOp50: "29,300",
        },
        {
          grade: "Grade D (Sterile)",
          isoAtRest: "ISO 8",
          isoInOp: "Not defined",
          atRest05: "3,520,000",
          atRest50: "29,300",
          inOp05: "Not defined",
          inOp50: "Not defined",
        },
        {
          grade: "Grade E (Non-Sterile)",
          isoAtRest: "-",
          isoInOp: "-",
          atRest05: "3,520,000",
          atRest50: "29,000",
          inOp05: "Not defined",
          inOp50: "Not defined",
        },
        {
          grade: "Grade F (Non-Sterile)",
          isoAtRest: "-",
          isoInOp: "-",
          atRest05: "Not defined",
          atRest50: "Not defined",
          inOp05: "Not defined",
          inOp50: "Not defined",
        },
      ],
      tableANote:
        "*Table note: Per CPOB 2024 & Annex 1, >= 5.0 um particle limits for Grade A and Grade B (at rest) remain monitored as environmental quality indicators even though ISO 14644-1:2015 no longer uses them for primary ISO 5 classification.",
      tableBTitle:
        "Table B: Microbial Contamination Limits (Recommended Sterile Operational Limits)",
      tableBHeaders: {
        grade: "Grade",
        airSample: "Air Sample (CFU/m3)",
        settlePlate: "Settle Plate 90 mm (CFU/4 h)",
        contactPlate: "Contact Plate 55 mm (CFU/plate)",
        glovePrint: "Glove Print 5 fingers (CFU/glove)",
      },
      tableBRows: [
        {
          grade: "Grade A",
          airSample: "< 1 (no growth)",
          settlePlate: "< 1",
          contactPlate: "< 1",
          glovePrint: "< 1",
        },
        {
          grade: "Grade B",
          airSample: "10",
          settlePlate: "5",
          contactPlate: "5",
          glovePrint: "5",
        },
        {
          grade: "Grade C",
          airSample: "100",
          settlePlate: "50",
          contactPlate: "25",
          glovePrint: "-",
        },
        {
          grade: "Grade D",
          airSample: "200",
          settlePlate: "100",
          contactPlate: "50",
          glovePrint: "-",
        },
      ],
      tableBNote:
        "Note: For Grade E (Non-Sterile), microbial limits are defined internally by each facility based on product risk and CPOB guidelines.",
    },
    diagrams: {
      eyebrow: "TECHNICAL SCHEMATICS",
      title: "Cleanroom & HEPA Qualification Diagrams",
      items: [
        {
          id: "cascade",
          code: "4A",
          title: "Pressure Cascade Schemes (Cascade, Bubble & Sink)",
          description:
            "Comparison of room differential pressure layouts (Pa) and directional airflow arrows from higher to lower pressure for product protection and contaminant containment.",
        },
        {
          id: "hepa",
          code: "4B",
          title: "HEPA Filter Integrity Test Flow (ISO 14644-3:2019)",
          description:
            "Upstream PAO/DOP aerosol challenge injection inside supply ducting, 100% upstream concentration reference, and downstream photometer scanning across media and housing seals (<= 0.01% penetration limit).",
        },
        {
          id: "grid-smoke",
          code: "4C",
          title: "Particle Sampling Grid & Airflow Visualization (Smoke Study)",
          description:
            "Cleanroom floor plan grid for non-viable particle sampling points (NL) paired with unidirectional/laminar (Grade A) versus controlled turbulent airflow (Grades B-E).",
        },
      ],
    },
    impact: {
      eyebrow: "OUTCOMES & IMPACT",
      title: "Value Delivered & Quality Standards",
      items: [
        {
          title: "Cross-Grade Regulatory Alignment",
          description:
            "Qualification documentation aligned with current references (CPOB 2024, ISO 14644-1:2015 & ISO 14644-3:2019) across sterile and non-sterile areas.",
        },
        {
          title: "Calculation & Data Accuracy",
          description:
            "Standardized ACH calculations, sampling point determination, and recovery time verification reduce deviation risk during inspections.",
        },
        {
          title: "Contamination Risk Mitigation",
          description:
            "HEPA integrity verification, pressure cascades, and smoke studies confirm production environments are safe prior to release.",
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
