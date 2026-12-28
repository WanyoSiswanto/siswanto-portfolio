import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siswanto — Validation & Qualification Specialist | Farmasi GMP & CSV",
  description:
    "Portofolio profesional Siswanto, Validation & Qualification Specialist dengan pengalaman 12+ tahun di industri manufaktur farmasi (IQ, OQ, PQ, Sterilization Validation, HVAC, CSV) serta keahlian S1 Teknik Informatika & Data Analytics.",
  keywords: [
    "Siswanto",
    "Validation Specialist",
    "Qualification Specialist",
    "GMP",
    "CPOB",
    "IQ OQ PQ",
    "Sterilization Validation",
    "Media Fill",
    "HVAC Cleanroom",
    "CSV",
    "21 CFR Part 11",
    "GAMP 5",
    "Data Analytics Farmasi",
    "Bandung Barat",
  ],
  authors: [{ name: "Siswanto" }],
  openGraph: {
    title: "Siswanto — Validation & Qualification Specialist",
    description:
      "12+ tahun pengalaman validasi, kualifikasi peralatan, dan kalibrasi sesuai GMP di industri farmasi, dipadukan dengan S1 Teknik Informatika & analitik data.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F5F0E6] text-[#1E3B2F] font-sans selection:bg-[#1E3B2F] selection:text-[#F5F0E6]">
        {children}
      </body>
    </html>
  );
}
