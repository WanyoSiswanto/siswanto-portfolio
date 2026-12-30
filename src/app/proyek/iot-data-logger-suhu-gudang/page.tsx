import type { Metadata } from "next";
import IotLoggerCaseStudyView from "@/components/case-studies/IotLoggerCaseStudyView";

export const metadata: Metadata = {
  title:
    "Prototipe IoT Data Logger Suhu Gudang (ESP32, DS18B20 & Cloud) | Siswanto",
  description:
    "Studi kasus prototipe sistem pemantau suhu gudang berbasis mikrokontroler ESP32, sensor DS18B20, dan database cloud beserta perspektif kesiapan GxP dan validasi farmasi.",
};

export default function IotDataLoggerCaseStudyPage() {
  return <IotLoggerCaseStudyView />;
}
