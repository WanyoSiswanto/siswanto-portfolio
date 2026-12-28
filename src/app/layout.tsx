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
  title: "Siswanto — Validation & Qualification Specialist | GMP & CSV",
  description:
    "Portofolio personal branding Siswanto, Validation & Qualification Specialist dengan 12+ tahun pengalaman industri farmasi GMP (IQ, OQ, PQ, Sterilization Validation, Media Fill, HVAC, CSV) serta lulusan S1 Teknik Informatika & Data Analytics.",
  keywords: [
    "Siswanto",
    "Validation Specialist",
    "Qualification Specialist",
    "GMP Compliance",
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
    title: "Siswanto — Your Validation & Quality Partner",
    description:
      "12+ tahun pengalaman validasi & kualifikasi farmasi GMP dipadukan dengan S1 Teknik Informatika dan analitik data.",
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
      <body className="min-h-full bg-[#0F1B29] text-[#111827] font-sans selection:bg-[#C89B4B] selection:text-[#0F1B29]">
        {children}
      </body>
    </html>
  );
}
