import type { Metadata } from "next";
import HvacCaseStudyView from "@/components/case-studies/HvacCaseStudyView";

export const metadata: Metadata = {
  title:
    "Kualifikasi Sistem Tata Udara (HVAC) & Cleanroom | Studi Kasus | Siswanto",
  description:
    "Studi kasus kualifikasi kinerja HVAC & ruang bersih kelas Steril (A-D) dan Non-Steril (E-F) berdasarkan CPOB 2024, ISO 14644-1:2015, dan ISO 14644-3:2019: Temperature/RH, Particle Count, Mikroba, DP, Smoke Study, HEPA Integrity, ACH, dan Recovery Time.",
};

export default function HvacCaseStudyPage() {
  return <HvacCaseStudyView />;
}
