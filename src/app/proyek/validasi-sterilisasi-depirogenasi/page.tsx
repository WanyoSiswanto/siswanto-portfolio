import type { Metadata } from "next";
import SterilizationCaseStudyView from "@/components/case-studies/SterilizationCaseStudyView";

export const metadata: Metadata = {
  title:
    "Validasi Proses Sterilisasi Termal & Depirogenasi — Studi Kasus | Siswanto",
  description:
    "Studi kasus Kualifikasi Kinerja (PQ) Autoclave, Dry Heat Oven, dan Depirogenation Tunnel: pemetaan termal empty & loaded chamber, uji penetrasi panas, Biological Indicator (BI), dan verifikasi endotoksin sesuai CPOB/GMP.",
};

export default function SterilizationCaseStudyPage() {
  return <SterilizationCaseStudyView />;
}
