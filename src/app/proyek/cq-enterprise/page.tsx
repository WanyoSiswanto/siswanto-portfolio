import type { Metadata } from "next";
import CqEnterpriseCaseStudyView from "@/components/case-studies/CqEnterpriseCaseStudyView";

export const metadata: Metadata = {
  title:
    "CQ Enterprise: Sistem Monitoring Kalibrasi, Kualifikasi & Validasi | Siswanto",
  description:
    "Aplikasi berbasis web CQ Enterprise untuk mengelola jadwal kalibrasi, kualifikasi, validasi, approval berjenjang, audit trail, tanda tangan elektronik, dan penyusunan RIV otomatis dengan mengacu pada prinsip 21 CFR Part 11 dan GAMP 5.",
};

export default function CqEnterpriseCaseStudyPage() {
  return <CqEnterpriseCaseStudyView />;
}
