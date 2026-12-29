import type { Metadata } from "next";
import EquipmentLifecycleCaseStudyView from "@/components/case-studies/EquipmentLifecycleCaseStudyView";

export const metadata: Metadata = {
  title:
    "Siklus Kualifikasi Peralatan: Dari URS, FAT/SAT hingga IQ/OQ/PQ | Studi Kasus | Siswanto",
  description:
    "Studi kasus siklus hidup kualifikasi peralatan farmasi dari analisis URS, FAT/SAT hingga IQ/OQ/PQ, lengkap dengan pembelajaran lapangan mesin Tube Filling dan kajian awal CSV.",
};

export default function EquipmentLifecycleCaseStudyPage() {
  return <EquipmentLifecycleCaseStudyView />;
}
