import type { Metadata } from "next";
import CsvCaseStudyView from "@/components/case-studies/CsvCaseStudyView";

export const metadata: Metadata = {
  title: "Computerized System Validation (CSV) | Studi Kasus | Siswanto",
  description:
    "Pendekatan berbasis risiko dan berpikir kritis dalam Computerized System Validation (CSV): pengalaman lapangan SCADA/BAS, Brevetti, HPLC, serta kerangka GAMP 5 (2nd Ed.), USP <1058>, dan USP <1029>.",
};

export default function CsvCaseStudyPage() {
  return <CsvCaseStudyView />;
}
