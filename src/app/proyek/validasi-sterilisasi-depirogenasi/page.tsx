import type { Metadata } from "next";
import SterilizationCaseStudyView from "@/components/case-studies/SterilizationCaseStudyView";

export const metadata: Metadata = {
  title:
    "Studi Kasus: Validasi Proses Sterilisasi Termal & Depirogenasi | Siswanto",
  description:
    "Studi kasus Kualifikasi Kinerja (PQ) Autoclave, Dry Heat Oven, dan Depyrogenation Tunnel: pemetaan termal empty dan loaded chamber, uji penetrasi panas, Biological Indicator (BI), serta verifikasi endotoksin sesuai CPOB/GMP.",
};

export default function SterilizationCaseStudyPage() {
  return <SterilizationCaseStudyView />;
}
